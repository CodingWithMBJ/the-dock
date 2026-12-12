import { useCallback, useEffect, useReducer, useState } from "react";

import IntroCard from "./components/IntroCard";
import StackExplorer from "./components/StackExplorer";
import StackModal from "./components/StackModal";

import type { StackSelection } from "./types/stack.types";
import type { Technology } from "./types/technology.types";

import {
  initialStackLifecycleState,
  stackLifecycleReducer,
} from "./state/stackLifecycleReducer";

import useMediaQuery from "../../shared/hooks/useMediaQuery";

import "./styles/Home.css";

// Desktop experience.
const DesktopHome = () => {
  const [lifecycle, dispatch] = useReducer(
    stackLifecycleReducer,
    initialStackLifecycleState,
  );

  const [isLocked, setIsLocked] = useState(false);

  const [selectedTechnology, setSelectedTechnology] =
    useState<Technology | null>(null);

  const handleStackSelect = (selectedStack: StackSelection) => {
    setIsLocked(selectedStack !== "neutral");

    if (
      selectedStack === "neutral" ||
      selectedStack !== lifecycle.requestedStack
    ) {
      setSelectedTechnology(null);
    }

    dispatch({
      type: "STACK_REQUESTED",
      stack: selectedStack,
    });
  };

  const handleStackLock = () => {
    if (lifecycle.phase !== "stack-active") return;

    setIsLocked(true);
  };

  const handleTechnologySelect = (technology: Technology) => {
    if (lifecycle.phase !== "stack-active") return;

    setSelectedTechnology(technology);
    setIsLocked(true);
  };

  const handlePositionComplete = useCallback(() => {
    dispatch({
      type: "INTRO_POSITIONED",
    });
  }, []);

  const handleStackEnterComplete = useCallback(() => {
    dispatch({
      type: "STACK_ENTERED",
    });
  }, []);

  const handleStackExitComplete = useCallback(() => {
    dispatch({
      type: "STACK_EXITED",
    });
  }, []);

  // Full-viewport pointer exploration.
  useEffect(() => {
    if (isLocked) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      if (
        event.target instanceof Element &&
        event.target.closest("button, a, .dock-surface")
      ) {
        return;
      }

      const viewportWidth = window.innerWidth;

      if (viewportWidth === 0) return;

      const pointerX = event.clientX;

      const contentWidth = viewportWidth * 0.94;

      const neutralCardWidth = Math.min(contentWidth * 0.85, 800);

      const sideSpace = (viewportWidth - neutralCardWidth) / 2;

      const activationWidth = Math.max(0, sideSpace - 24);

      const leftBoundary = activationWidth;

      const rightBoundary = viewportWidth - activationWidth;

      let currentZone: StackSelection = "neutral";

      if (pointerX < leftBoundary) {
        currentZone = "backend";
      } else if (pointerX > rightBoundary) {
        currentZone = "frontend";
      }

      if (lifecycle.requestedStack === currentZone) {
        return;
      }

      setSelectedTechnology(null);

      dispatch({
        type: "STACK_REQUESTED",
        stack: currentZone,
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [isLocked, lifecycle.requestedStack]);

  return (
    <section
      className="home-workspace"
      data-layout="desktop"
      data-stack={lifecycle.activeStack}
      data-phase={lifecycle.phase}
      data-locked={isLocked}
    >
      <IntroCard
        onStackSelect={handleStackSelect}
        onPositionComplete={handlePositionComplete}
        activeStack={lifecycle.activeStack}
        phase={lifecycle.phase}
      />

      <StackExplorer
        activeStack={lifecycle.renderedStack}
        onEnterComplete={handleStackEnterComplete}
        onExitComplete={handleStackExitComplete}
        phase={lifecycle.phase}
        selectedTechnology={selectedTechnology}
        onTechnologySelect={handleTechnologySelect}
        onStackLock={handleStackLock}
        isLocked={isLocked}
      />
    </section>
  );
};

// Mobile and tablet experience.
const CompactHome = () => {
  const [modalStack, setModalStack] = useState<StackSelection>("neutral");

  const [selectedTechnology, setSelectedTechnology] =
    useState<Technology | null>(null);

  const handleStackSelect = (selectedStack: StackSelection) => {
    setSelectedTechnology(null);
    setModalStack(selectedStack);
  };

  const handleModalClose = useCallback(() => {
    setModalStack("neutral");
    setSelectedTechnology(null);
  }, []);

  return (
    <section
      className="home-workspace"
      data-layout="compact"
      data-stack="neutral"
      data-phase="neutral"
    >
      <IntroCard
        onStackSelect={handleStackSelect}
        activeStack="neutral"
        phase="neutral"
        isCompact
      />

      {modalStack !== "neutral" && (
        <StackModal
          activeStack={modalStack}
          selectedTechnology={selectedTechnology}
          onTechnologySelect={setSelectedTechnology}
          onClose={handleModalClose}
        />
      )}
    </section>
  );
};

// Select the appropriate experience.
const Home = () => {
  const isCompact = useMediaQuery("(max-width: 1024px), (pointer: coarse)");

  return isCompact ? <CompactHome /> : <DesktopHome />;
};

export default Home;

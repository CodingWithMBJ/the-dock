import { useCallback, useEffect, useReducer, useState } from "react";

import IntroCard from "./components/IntroCard";
import StackExplorer from "./components/StackExplorer";

import type { StackSelection } from "./types/stack.types";
import type { Technology } from "./types/technology.types";

import {
  initialStackLifecycleState,
  stackLifecycleReducer,
} from "./state/stackLifecycleReducer";

import "./styles/Home.css";
import useMediaQuery from "../../shared/hooks/useMediaQuery";

const Home = () => {
  const [lifecycle, dispatch] = useReducer(
    stackLifecycleReducer,
    initialStackLifecycleState,
  );

  const [isLocked, setIsLocked] = useState(false);

  const [selectedTechnology, setSelectedTechnology] =
    useState<Technology | null>(null);

  const isCompact = useMediaQuery("(max-width: 1024px), (pointer: coarse)");

  // Intentional stack selection.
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

  // Lock the currently revealed stack.
  const handleStackLock = () => {
    if (lifecycle.phase !== "stack-active") return;

    setIsLocked(true);
  };

  // Technology selection.
  const handleTechnologySelect = (technology: Technology) => {
    if (lifecycle.phase !== "stack-active") return;

    setSelectedTechnology(technology);
    setIsLocked(true);
  };

  // IntroCard positioning completion.
  const handlePositionComplete = useCallback(() => {
    dispatch({
      type: "INTRO_POSITIONED",
    });
  }, [dispatch]);

  // Stack emergence completion.
  const handleStackEnterComplete = useCallback(() => {
    dispatch({
      type: "STACK_ENTERED",
    });
  }, [dispatch]);

  // Stack collapse completion.
  const handleStackExitComplete = useCallback(() => {
    dispatch({
      type: "STACK_EXITED",
    });
  }, [dispatch]);

  // Full-viewport automatic pointer exploration.
  useEffect(() => {
    if (isCompact || isLocked) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      // Protect interactive controls.
      if (
        event.target instanceof Element &&
        event.target.closest("button, a, .dock-surface")
      ) {
        return;
      }

      const viewportWidth = window.innerWidth;

      if (viewportWidth === 0) return;

      const pointerX = event.clientX;

      // Main occupies 94% of the viewport.
      const contentWidth = viewportWidth * 0.94;

      // Match the neutral IntroCard sizing in Home.css.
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
  }, [isCompact, isLocked, lifecycle.requestedStack]);

  return (
    <section
      className="home-workspace"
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

export default Home;

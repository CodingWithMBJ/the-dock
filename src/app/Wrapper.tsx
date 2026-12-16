import AmbientEnvironment from "../features/ambient/AmbientEnvironment";

import Dock from "../features/dock/Dock";

import OpeningExperience from "../features/opening/components/OpeningExperience";

import useOpeningSequence from "../features/opening/hooks/useOpeningSequence";

import SectionTransitionHost from "./SectionTransitionHost";

import "./Wrapper.css";

import { useLocation, useNavigate } from "react-router-dom";

import { navigationItems } from "../features/dock/data/navigation";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";

import {
  lifecycleReducer,
  initialLifecycleState,
} from "./lifecycle.reducer.ts";

import AppRoutes from "./AppRoutes.tsx";

import useMediaQuery from "../shared/hooks/useMediaQuery";

const Wrapper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isCompactLayout = useMediaQuery(
    "(max-width: 1024px), (pointer: coarse)",
  );

  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  const {
    phase: openingPhase,
    isOpening,
    completePhase: completeOpeningPhase,
    unlockProfile,
    returnToIntro,
  } = useOpeningSequence(location.pathname, prefersReducedMotion);

  const [returnRequest, setIsReturningToIntro] = useState(false);
  // A section URL takes precedence over a pending return request.
  const isReturningToIntro = returnRequest && location.pathname === "/";
  const [returnOrigin, setReturnOrigin] = useState(location.key);
  if (returnRequest && location.pathname !== "/" && location.key !== returnOrigin) {
    setIsReturningToIntro(false);
  }
  const wrapperRef = useRef<HTMLDivElement>(null);
  const previousOpening = useRef(isOpening);

  const shouldSkipDockTransition = isCompactLayout || prefersReducedMotion;

  const currentLocation = navigationItems.find(
    (item) => item.path === location.pathname,
  );

  const selected = currentLocation?.id ?? null;

  const [lifecycle, dispatch] = useReducer(
    lifecycleReducer,
    initialLifecycleState,
  );

  const renderedItem = navigationItems.find(
    (item) => item.id === lifecycle.renderedSection,
  );

  const renderedPath = renderedItem?.path ?? "/";

  useLayoutEffect(() => {
    if (isCompactLayout) window.scrollTo({ top: 0, behavior: "instant" });
  }, [renderedPath, isCompactLayout, isOpening]);

  const isIdle = lifecycle.phase === "idle";

  const isPositioning =
    lifecycle.phase === "dock-positioning" ||
    lifecycle.phase === "dock-returning";

  const dockPosition =
    isIdle || lifecycle.phase === "dock-returning" ? "center" : "bottom";

  /* Request sections only when unlocked */

  useEffect(() => {
    if (isOpening) return;

    dispatch({
      type: "SECTION_REQUESTED",
      section: isReturningToIntro ? null : selected,
    });
  }, [selected, isOpening, isReturningToIntro]);

  /* Navigation */

  const handleSectionSelect = (id: string) => {
    if (isOpening || isReturningToIntro) {
      return;
    }

    const current = navigationItems.find((item) => item.id === id);

    if (!current) return;

    if (selected === id) {
      if (isCompactLayout) {
        if (id === "home") return;

        navigate("/home");
      } else {
        navigate("/");
      }
    } else {
      navigate(current.path);
    }
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || isOpening ||
          isReturningToIntro || !selected || document.querySelector("dialog[open]")) return;
      if (isCompactLayout && selected === "home") return;
      event.preventDefault();
      navigate(isCompactLayout ? "/home" : "/");
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpening, isReturningToIntro, selected, isCompactLayout, navigate]);

  useEffect(() => {
    if (previousOpening.current && !isOpening) {
      wrapperRef.current?.querySelector<HTMLButtonElement>(".dock-theme-button")?.focus({ preventScroll: true });
    }
    previousOpening.current = isOpening;
  }, [isOpening]);

  /* Request return to intro */

  const handleReturnToIntro = () => {
    if (isOpening || isReturningToIntro) {
      return;
    }

    setReturnOrigin(location.key);
    setIsReturningToIntro(true);

    navigate("/", {
      replace: true,
    });

    dispatch({
      type: "SECTION_REQUESTED",
      section: null,
    });
  };

  /* Start reverse opening only after sections close */

  useEffect(() => {
    if (
      isReturningToIntro &&
      !isOpening &&
      isIdle &&
      location.pathname === "/"
    ) {
      returnToIntro();
    }
  }, [isReturningToIntro, isOpening, isIdle, location.pathname, returnToIntro]);

  /* Unlock after returning */

  const handleUnlock = () => {
    setIsReturningToIntro(false);
    unlockProfile();
  };

  /* Dock positioning completion */

  const handlePositionComplete = () => {
    if (isOpening) return;

    if (lifecycle.phase === "dock-positioning") {
      dispatch({
        type: "DOCK_POSITIONED",
      });
    }

    if (lifecycle.phase === "dock-returning") {
      dispatch({
        type: "DOCK_RETURNED",
      });
    }
  };

  const handleEnterComplete = () => {
    dispatch({
      type: "SECTION_ENTERED",
    });
  };

  const handleExitComplete = () => {
    dispatch({
      type: "SECTION_EXITED",
    });
  };

  /* Invalid route handling */

  useEffect(() => {
    if (location.pathname !== "/" && currentLocation === undefined) {
      navigate("/", {
        replace: true,
      });
    }
  }, [location.pathname, currentLocation, navigate]);

  /* Compact and reduced-motion dock lifecycle */

  useEffect(() => {
    if (isOpening || !shouldSkipDockTransition) {
      return;
    }

    if (lifecycle.phase === "dock-positioning") {
      dispatch({
        type: "DOCK_POSITIONED",
      });
    }

    if (lifecycle.phase === "dock-returning") {
      dispatch({
        type: "DOCK_RETURNED",
      });
    }
  }, [shouldSkipDockTransition, lifecycle.phase, isOpening]);

  /* Open Home on compact devices after unlocking */

  useEffect(() => {
    if (isOpening || isReturningToIntro) {
      return;
    }

    if (isCompactLayout && location.pathname === "/") {
      navigate("/home", {
        replace: true,
      });
    }
  }, [
    isCompactLayout,
    location.pathname,
    navigate,
    isOpening,
    isReturningToIntro,
  ]);

  /* Reduced-motion section lifecycle */

  useEffect(() => {
    if (isOpening || !prefersReducedMotion) {
      return;
    }

    if (lifecycle.phase === "section-entering") {
      dispatch({
        type: "SECTION_ENTERED",
      });
    }

    if (lifecycle.phase === "section-exiting") {
      dispatch({
        type: "SECTION_EXITED",
      });
    }
  }, [prefersReducedMotion, lifecycle.phase, isOpening]);

  return (
    <div ref={wrapperRef} className="wrapper" data-opening-phase={openingPhase}>
      <AmbientEnvironment />

      <main inert={isOpening || isReturningToIntro}>
        {!isOpening && lifecycle.renderedSection !== null && (
          <SectionTransitionHost
            phase={lifecycle.phase}
            onEnterComplete={handleEnterComplete}
            onExitComplete={handleExitComplete}
          >
            <AppRoutes path={renderedPath} />
          </SectionTransitionHost>
        )}
      </main>

      <OpeningExperience
        phase={openingPhase}
        onPhaseComplete={completeOpeningPhase}
        onUnlock={handleUnlock}
      />

      <Dock
        onSectionSelect={handleSectionSelect}
        activeSection={isReturningToIntro ? null : selected}
        position={dockPosition}
        onPositionComplete={handlePositionComplete}
        canDrag={isIdle && !isOpening && !isReturningToIntro}
        isPositioning={isPositioning && !isOpening}
        openingPhase={openingPhase}
        onOpeningPhaseComplete={completeOpeningPhase}
        onReturnToIntro={handleReturnToIntro}
        isReturningToIntro={isReturningToIntro}
      />
    </div>
  );
};

export default Wrapper;

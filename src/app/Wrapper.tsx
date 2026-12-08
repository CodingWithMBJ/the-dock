import AmbientEnvironment from "../features/ambient/AmbientEnvironment";
import Dock from "../features/dock/Dock";
import SectionTransitionHost from "./SectionTransitionHost";
import "./Wrapper.css";
import { useLocation, useNavigate } from "react-router-dom";
import { navigationItems } from "../features/dock/data/navigation";
import { useEffect, useReducer } from "react";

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

  useEffect(() => {
    dispatch({ type: "SECTION_REQUESTED", section: selected });
  }, [selected]);

  const dockPosition =
    lifecycle.phase === "idle" || lifecycle.phase === "dock-returning"
      ? "center"
      : "bottom";

  const handleSectionSelect = (id: string) => {
    const current = navigationItems.find((item) => item.id === id);

    if (!current) {
      return;
    }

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

  const handlePositionComplete = () => {
    if (lifecycle.phase === "dock-positioning") {
      dispatch({ type: "DOCK_POSITIONED" });
    }

    if (lifecycle.phase === "dock-returning") {
      dispatch({ type: "DOCK_RETURNED" });
    }
  };

  const handleEnterComplete = () => {
    dispatch({ type: "SECTION_ENTERED" });
  };

  const handleExitComplete = () => {
    dispatch({ type: "SECTION_EXITED" });
  };

  const isIdle = lifecycle.phase === "idle";
  const isPositioning =
    lifecycle.phase === "dock-positioning" ||
    lifecycle.phase === "dock-returning";

  useEffect(() => {
    if (location.pathname !== "/" && currentLocation === undefined) {
      navigate("/", { replace: true });
    }
  }, [location.pathname, currentLocation, navigate]);

  useEffect(() => {
    if (!shouldSkipDockTransition) return;

    if (lifecycle.phase === "dock-positioning") {
      dispatch({ type: "DOCK_POSITIONED" });
    }

    if (lifecycle.phase === "dock-returning") {
      dispatch({ type: "DOCK_RETURNED" });
    }
  }, [shouldSkipDockTransition, lifecycle.phase]);

  useEffect(() => {
    if (isCompactLayout && location.pathname === "/") {
      navigate("/home", { replace: true });
    }
  }, [isCompactLayout, location.pathname, navigate]);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    if (lifecycle.phase === "section-entering") {
      dispatch({ type: "SECTION_ENTERED" });
    }

    if (lifecycle.phase === "section-exiting") {
      dispatch({ type: "SECTION_EXITED" });
    }
  }, [prefersReducedMotion, lifecycle.phase]);

  return (
    <div className="wrapper">
      <AmbientEnvironment />
      <main>
        {lifecycle.renderedSection !== null && (
          <SectionTransitionHost
            phase={lifecycle.phase}
            onEnterComplete={handleEnterComplete}
            onExitComplete={handleExitComplete}
          >
            <AppRoutes path={renderedPath} />
          </SectionTransitionHost>
        )}
      </main>
      <Dock
        onSectionSelect={handleSectionSelect}
        activeSection={selected}
        position={dockPosition}
        onPositionComplete={handlePositionComplete}
        canDrag={isIdle}
        isPositioning={isPositioning}
      />
    </div>
  );
};

export default Wrapper;

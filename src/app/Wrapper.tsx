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

const Wrapper = () => {
  const navigate = useNavigate();
  const location = useLocation();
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
      navigate("/");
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

  useEffect(() => {
    if (location.pathname !== "/" && currentLocation === undefined) {
      navigate("/", { replace: true });
    }
  }, [location.pathname, currentLocation, navigate]);

  return (
    <div className="wrapper">
      <AmbientEnvironment />
      <main>
        {lifecycle.renderedSection !== null && (
          <SectionTransitionHost phase={lifecycle.phase}>
            <AppRoutes path={renderedPath} />
          </SectionTransitionHost>
        )}
        <p className="lifecycle-debug">{lifecycle.phase}</p>
      </main>
      <Dock
        onSectionSelect={handleSectionSelect}
        activeSection={selected}
        position={dockPosition}
        onPositionComplete={handlePositionComplete}
      />
    </div>
  );
};

export default Wrapper;

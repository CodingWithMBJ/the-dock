import { useCallback, useReducer } from "react";

import IntroCard from "./components/IntroCard";
import StackExplorer from "./components/StackExplorer";
import "./styles/Home.css";

import type { StackSelection } from "./types/stack.types";

import {
  initialStackLifecycleState,
  stackLifecycleReducer,
} from "./state/stackLifecycleReducer";

const Home = () => {
  const [lifecycle, dispatch] = useReducer(
    stackLifecycleReducer,
    initialStackLifecycleState,
  );

  const handleStackSelect = (selectedStack: StackSelection) => {
    dispatch({
      type: "STACK_REQUESTED",
      stack: selectedStack,
    });
  };

  const handlePositionComplete = useCallback(() => {
    dispatch({
      type: "INTRO_POSITIONED",
    });
  }, [dispatch]);

  const handleStackEnterComplete = () => {
    dispatch({
      type: "STACK_ENTERED",
    });
  };

  const handleStackExitComplete = () => {
    dispatch({
      type: "STACK_EXITED",
    });
  };

  return (
    <section
      className="home-workspace"
      data-stack={lifecycle.activeStack}
      data-phase={lifecycle.phase}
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
      />
    </section>
  );
};

export default Home;

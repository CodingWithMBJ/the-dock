import {
  backendTechnologies,
  frontendTechnologies,
} from "../data/technologies";
import TechnologyCard from "./TechnologyCard";
import "../styles/StackExplorer.css";
import type { StackSelection, StackPhase } from "../types/stack.types";
import type { AnimationEvent } from "react";

interface StackExplorerProps {
  activeStack: StackSelection;
  onEnterComplete: () => void;
  onExitComplete: () => void;
  phase: StackPhase;
}

const StackExplorer = ({
  activeStack,
  onEnterComplete,
  onExitComplete,
  phase,
}: StackExplorerProps) => {
  const handleAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.animationName === "stack-emerge") {
      onEnterComplete();
    }

    if (event.animationName === "stack-collapse") {
      onExitComplete();
    }
  };

  return (
    <section className="stack-explorer" data-phase={phase}>
      {activeStack === "backend" && (
        <section className="backend-stack" onAnimationEnd={handleAnimationEnd}>
          <h2>Backend Technologies</h2>
          <div className="technology-grid">
            {backendTechnologies.map((bt) => (
              <TechnologyCard technology={bt} key={bt.id} />
            ))}
          </div>
        </section>
      )}

      {activeStack === "frontend" && (
        <section className="frontend-stack" onAnimationEnd={handleAnimationEnd}>
          <h2>Frontend Technologies</h2>
          <div className="technology-grid">
            {frontendTechnologies.map((ft) => (
              <TechnologyCard technology={ft} key={ft.id} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default StackExplorer;

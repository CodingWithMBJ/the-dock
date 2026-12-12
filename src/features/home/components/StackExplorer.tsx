import { useEffect, type AnimationEvent } from "react";

import {
  backendTechnologies,
  frontendTechnologies,
} from "../data/technologies";

import TechnologyCard from "./TechnologyCard";

import type { StackSelection, StackPhase } from "../types/stack.types";

import "../styles/StackExplorer.css";
import useMediaQuery from "../../../shared/hooks/useMediaQuery";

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
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  useEffect(() => {
    if (!prefersReducedMotion) return;

    if (phase === "stack-entering") {
      onEnterComplete();
    }

    if (phase === "stack-exiting") {
      onExitComplete();
    }
  }, [prefersReducedMotion, phase, onEnterComplete, onExitComplete]);

  const handleAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.animationName === "stack-emerge" && phase === "stack-entering") {
      onEnterComplete();
    }

    if (event.animationName === "stack-collapse" && phase === "stack-exiting") {
      onExitComplete();
    }
  };

  return (
    <section className="stack-explorer" data-phase={phase}>
      {activeStack === "backend" && (
        <section className="backend-stack" onAnimationEnd={handleAnimationEnd}>
          <h2>Backend Technologies</h2>

          <div className="technology-grid">
            {backendTechnologies.map((technology) => (
              <TechnologyCard technology={technology} key={technology.id} />
            ))}
          </div>
        </section>
      )}

      {activeStack === "frontend" && (
        <section className="frontend-stack" onAnimationEnd={handleAnimationEnd}>
          <h2>Frontend Technologies</h2>

          <div className="technology-grid">
            {frontendTechnologies.map((technology) => (
              <TechnologyCard technology={technology} key={technology.id} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default StackExplorer;

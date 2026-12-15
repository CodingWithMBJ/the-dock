import { useEffect, type AnimationEvent } from "react";

import {
  backendTechnologies,
  frontendTechnologies,
} from "../data/technologies";

import TechnologyGroups from "./TechnologyGroups";

import type { StackSelection, StackPhase } from "../types/stack.types";

import type { Technology } from "../types/technology.types";

import "../styles/StackExplorer.css";
import useMediaQuery from "../../../shared/hooks/useMediaQuery";

interface StackExplorerProps {
  activeStack: StackSelection;
  onEnterComplete: () => void;
  onExitComplete: () => void;
  phase: StackPhase;
  selectedTechnology: Technology | null;
  onTechnologySelect: (technology: Technology) => void;
}

const StackExplorer = ({
  activeStack,
  onEnterComplete,
  onExitComplete,
  phase,
  selectedTechnology,
  onTechnologySelect,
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

  const isBackend = activeStack === "backend";

  const technologies = isBackend ? backendTechnologies : frontendTechnologies;

  const stackTitle = isBackend
    ? "Backend Technologies"
    : "Frontend Technologies";

  const stackClassName = isBackend ? "backend-stack" : "frontend-stack";

  return (
    <section className="stack-explorer" data-phase={phase}>
      {activeStack !== "neutral" && (
        <section
          key={activeStack}
          className={stackClassName}
          onAnimationEnd={handleAnimationEnd}
        >
          <header className="stack-header">
            <h2>{stackTitle}</h2>
          </header>

          <TechnologyGroups
            key={activeStack}
            technologies={technologies}
            selectedTechnology={selectedTechnology}
            onTechnologySelect={onTechnologySelect}
            disabled={phase !== "stack-active"}
          />
        </section>
      )}
    </section>
  );
};

export default StackExplorer;

import { useEffect, type AnimationEvent } from "react";

import {
  backendTechnologies,
  frontendTechnologies,
} from "../data/technologies";

import TechnologyCard from "./TechnologyCard";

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
  onStackLock: () => void;
  isLocked: boolean;
}

const StackExplorer = ({
  activeStack,
  onEnterComplete,
  onExitComplete,
  phase,
  selectedTechnology,
  onTechnologySelect,
  onStackLock,
  isLocked,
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
    <section
      className="stack-explorer"
      data-phase={phase}
      data-locked={isLocked}
    >
      {activeStack !== "neutral" && (
        <section
          key={activeStack}
          className={stackClassName}
          onAnimationEnd={handleAnimationEnd}
          onClick={onStackLock}
        >
          <header className="stack-header">
            <h2>{stackTitle}</h2>

            <button
              type="button"
              className="stack-lock-button"
              onClick={onStackLock}
              disabled={isLocked || phase !== "stack-active"}
            >
              {isLocked ? "Stack locked" : "Lock stack"}
            </button>
          </header>

          <div className="technology-grid">
            {technologies.map((technology) => (
              <TechnologyCard
                key={technology.id}
                technology={technology}
                onTechnologySelect={onTechnologySelect}
                isSelected={selectedTechnology?.id === technology.id}
                disabled={phase !== "stack-active"}
              />
            ))}
          </div>

          {selectedTechnology && (
            <div className="technology-details" aria-live="polite">
              <h3>{selectedTechnology.name}</h3>

              <p>{selectedTechnology.description}</p>
            </div>
          )}
        </section>
      )}
    </section>
  );
};

export default StackExplorer;

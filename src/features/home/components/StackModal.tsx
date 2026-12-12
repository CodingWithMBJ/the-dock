import { useEffect, useId, useRef } from "react";

import { X } from "lucide-react";

import TechnologyCard from "./TechnologyCard";

import {
  backendTechnologies,
  frontendTechnologies,
} from "../data/technologies";

import type { StackSelection } from "../types/stack.types";
import type { Technology } from "../types/technology.types";

import "../styles/StackModal.css";

interface StackModalProps {
  activeStack: Exclude<StackSelection, "neutral">;
  selectedTechnology: Technology | null;
  onTechnologySelect: (technology: Technology) => void;
  onClose: () => void;
}

const StackModal = ({
  activeStack,
  selectedTechnology,
  onTechnologySelect,
  onClose,
}: StackModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();

  const isBackend = activeStack === "backend";

  const technologies = isBackend ? backendTechnologies : frontendTechnologies;

  const title = isBackend ? "Backend Technologies" : "Frontend Technologies";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previouslyFocused = document.activeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="stack-modal"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="stack-modal-content">
        <header className="stack-modal-header">
          <div>
            <p className="stack-modal-brand">CodingWithMBJ</p>

            <h2 id={titleId}>{title}</h2>
          </div>

          <button
            type="button"
            className="stack-modal-close"
            aria-label="Close technology explorer"
            onClick={onClose}
            autoFocus
          >
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <p className="stack-modal-description">
          Select a technology to explore my skills and learning journey.
        </p>

        <div className="stack-modal-grid">
          {technologies.map((technology) => (
            <TechnologyCard
              key={technology.id}
              technology={technology}
              onTechnologySelect={onTechnologySelect}
              isSelected={selectedTechnology?.id === technology.id}
              disabled={false}
            />
          ))}
        </div>

        <div className="stack-modal-details" aria-live="polite">
          {selectedTechnology ? (
            <>
              <h3>{selectedTechnology.name}</h3>

              <p>{selectedTechnology.description}</p>
            </>
          ) : (
            <p>Select a technology to view its details.</p>
          )}
        </div>

        <button type="button" className="stack-modal-back" onClick={onClose}>
          Back to introduction
        </button>
      </div>
    </dialog>
  );
};

export default StackModal;

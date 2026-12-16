import { useEffect, useId, useRef, useState } from "react";
import CaseStudyCard from "./CaseStudyCard";
import type { Project } from "../types/project.types";

interface ProjectModalProps {
  projects: Project[];
  project: Project;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const ProjectModal = ({ projects, project, onSelect, onClose }: ProjectModalProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const start = useRef<{ x: number; y: number } | null>(null);
  const [flipped, setFlipped] = useState(false);
  const index = projects.findIndex((item) => item.id === project.id);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const focus = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    const scrollY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
      if (focus instanceof HTMLElement && focus.isConnected) focus.focus({ preventScroll: true });
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, []);
  const move = (direction: number) => {
    const next = projects[(index + direction + projects.length) % projects.length];
    if (!next) return;
    setFlipped(false);
    onSelect(next.id);
    ref.current?.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <dialog ref={ref} className="project-modal" aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onTouchStart={(event) => {
        if (event.target instanceof Element && event.target.closest("[data-project-gallery]")) {
          start.current = null;
          return;
        }
        const touch = event.touches[0];
        start.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={(event) => {
        const origin = start.current;
        start.current = null;
        const touch = event.changedTouches[0];
        if (!origin || !touch) return;
        const dx = touch.clientX - origin.x;
        const dy = touch.clientY - origin.y;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
      }}>
      <header className="project-modal-header">
        <h2 id={titleId}>Project {index + 1} of {projects.length}</h2>
        <button type="button" onClick={onClose} autoFocus>Close</button>
      </header>
      <CaseStudyCard key={project.id} project={project} compact isFlipped={flipped} onFlip={() => { setFlipped((value) => !value); ref.current?.scrollTo({ top: 0, behavior: "instant" }); }} />
      <nav className="project-modal-nav" aria-label="Project navigation">
        <button type="button" onClick={() => move(-1)}>Previous</button>
        <button type="button" onClick={() => move(1)}>Next</button>
      </nav>
    </dialog>
  );
};
export default ProjectModal;

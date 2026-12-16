import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { ProjectScreenshot } from "../types/project.types";
import "../styles/ProjectGallery.css";

interface ProjectGalleryProps {
  projectName: string;
  screenshots: ProjectScreenshot[];
  fallback: ReactNode;
}

const ProjectGallery = ({ projectName, screenshots, fallback }: ProjectGalleryProps) => {
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const available = screenshots.filter((item) => !failed.includes(item.src));
  const index = Math.min(selected, Math.max(available.length - 1, 0));
  const current = available[index];
  const move = (direction: number) => {
    if (available.length > 1) setSelected((index + direction + available.length) % available.length);
  };
  const markFailed = (src: string) => setFailed((previous) => previous.includes(src) ? previous : [...previous, src]);

  useEffect(() => {
    if (!expanded) return;
    const element = dialog.current;
    const trigger = opener.current;
    if (!element) return;
    element.showModal();
    return () => {
      element.close();
      trigger?.focus({ preventScroll: true });
    };
  }, [expanded]);

  return (
    <section className="project-gallery" data-project-gallery aria-label={`${projectName} screenshots`}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        origin.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { origin.current = null; }}
      onTouchEnd={(event) => {
        const start = origin.current;
        origin.current = null;
        const touch = event.changedTouches[0];
        if (!start || !touch) return;
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
      }}>
      <div className="project-preview-visual">
        {current ? <>
          <img src={current.src} alt={current.alt} onError={() => markFailed(current.src)} />
          <button ref={opener} type="button" className="gallery-expand" aria-label="Enlarge screenshot" onClick={() => setExpanded(true)}><Maximize2 size={20} aria-hidden="true" /></button>
        </> : fallback}
      </div>
      {current && <p className="gallery-caption" aria-live="polite">{index + 1} of {available.length}{current.caption ? ` — ${current.caption}` : ""}</p>}
      {available.length > 1 && <div className="gallery-controls">
        <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
        <div className="gallery-thumbnails">
          {available.map((item, i) => <button type="button" key={`${item.src}-${i}`} aria-label={`View screenshot ${i + 1}: ${item.alt}`} aria-pressed={i === index} onClick={() => setSelected(i)}><img src={item.src} alt="" loading="lazy" onError={() => markFailed(item.src)} /></button>)}
        </div>
        <button type="button" aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
      </div>}
      {expanded && <dialog ref={dialog} className="gallery-dialog" aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); event.stopPropagation(); setExpanded(false); }}>
        <header><h3 id={titleId}>{projectName} screenshot</h3><button type="button" autoFocus onClick={() => setExpanded(false)}>Close image</button></header>
        {current ? <img src={current.src} alt={current.alt} onError={() => markFailed(current.src)} /> : <p>Screenshot unavailable.</p>}
        {current?.caption && <p>{current.caption}</p>}
      </dialog>}
    </section>
  );
};

export default ProjectGallery;

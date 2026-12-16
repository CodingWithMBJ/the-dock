import { useEffect, useId, useRef } from "react";
import { Download, ExternalLink } from "lucide-react";

interface ResumeDialogProps {
  src: string;
  onClose: () => void;
}

export default function ResumeDialog({ src, onClose }: ResumeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const trigger = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const scrollY = window.scrollY;
    root.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, []);

  return (
    <dialog ref={ref} className="resume-dialog" aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}>
      <header>
        <h2 id={titleId}>Software Engineering Résumé</h2>
        <button type="button" autoFocus onClick={onClose}>Close résumé</button>
      </header>
      <p className="resume-preview-note">If the preview is unavailable, open the original PDF or download it.</p>
      <div className="resume-actions">
        <a href={src} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={18} aria-hidden="true" /> Open original (new tab)
        </a>
        <a href={src} download="Mohamed-Jalloh-Resume.pdf">
          <Download size={18} aria-hidden="true" /> Download PDF
        </a>
      </div>
      <iframe src={src} title="Mohamed Jalloh résumé PDF" />
    </dialog>
  );
}

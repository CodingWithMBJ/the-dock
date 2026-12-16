import { useEffect, useId, useRef, useState } from "react";
import type { EducationCredential } from "../types/profile.types";

export default function CredentialDialog({ credential, onClose }: { credential: EducationCredential; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const trigger = document.activeElement;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    const scrollY = window.scrollY;
    root.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      root.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, []);
  const certificate = credential.certificate;
  return (
    <dialog ref={ref} className="credential-dialog" aria-labelledby={titleId} onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}>
      <header><h3 id={titleId}>{credential.issuer} certificate</h3><button type="button" autoFocus onClick={onClose}>Close certificate</button></header>
      {certificate && (certificate.kind === "image" ? (failed ? <p role="status">Certificate image unavailable.</p> : <img src={certificate.src} alt={`${credential.issuer} — ${credential.title}`} onError={() => setFailed(true)} />) : <iframe src={certificate.src} title={`${credential.issuer} certificate PDF`} />)}
      {certificate && <a href={certificate.src} target="_blank" rel="noopener noreferrer">Open original certificate (new tab)</a>}
    </dialog>
  );
}

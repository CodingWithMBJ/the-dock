import "./SectionTransitionHost.css";
import type { LifecyclePhase } from "./lifecycle.types";

interface SectionTransitionHostProps {
  children: React.ReactNode;
  phase: LifecyclePhase;
  onEnterComplete: () => void;
  onExitComplete: () => void;
}
const SectionTransitionHost = ({
  children,
  phase,
  onEnterComplete,
  onExitComplete,
}: SectionTransitionHostProps) => {
  return (
    <div
      className={`section-transition-host ${phase}`}
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === "section-emerge" &&
          phase === "section-entering"
        ) {
          onEnterComplete();
        }

        if (
          event.target === event.currentTarget &&
          event.animationName === "section-collapse" &&
          phase === "section-exiting"
        ) {
          onExitComplete();
        }
      }}
    >
      {children}
    </div>
  );
};

export default SectionTransitionHost;

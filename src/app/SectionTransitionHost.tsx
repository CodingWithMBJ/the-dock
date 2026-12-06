import "./SectionTransitionHost.css";
import type { LifecyclePhase } from "./lifecycle.types";

interface SectionTransitionHostProps {
  children: React.ReactNode;
  phase: LifecyclePhase;
}
const SectionTransitionHost = ({
  children,
  phase,
}: SectionTransitionHostProps) => {
  return <div className={`section-transition-host ${phase}`}>{children}</div>;
};

export default SectionTransitionHost;

export type OpeningPhase =
  | "brand"
  | "waiting"
  | "closing-circle"
  | "theme-revealing"
  | "theme-positioning"
  | "expanding"
  | "settling"
  | "complete"
  | "return-centering"
  | "retracting"
  | "theme-returning"
  | "theme-hiding"
  | "brand-restoring"
  | "navigation-revealing";

export interface OpeningExperienceProps {
  phase: OpeningPhase;
  onPhaseComplete: () => void;
  onUnlock: () => void;
}

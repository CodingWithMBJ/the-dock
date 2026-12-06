export type LifecyclePhase =
  | "idle"
  | "dock-positioning"
  | "section-entering"
  | "section-active"
  | "section-exiting"
  | "dock-returning";

export interface LifecycleState {
  phase: LifecyclePhase;
  requestedSection: string | null;
  renderedSection: string | null;
}

export type LifecycleAction =
  | {
      type: "SECTION_REQUESTED";
      section: string | null;
    }
  | { type: "DOCK_POSITIONED" }
  | { type: "SECTION_ENTERED" }
  | { type: "SECTION_EXITED" }
  | { type: "DOCK_RETURNED" };

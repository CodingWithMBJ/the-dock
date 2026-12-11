export type StackSelection = "neutral" | "backend" | "frontend";

export type StackPhase =
  | "neutral"
  | "intro-positioning"
  | "stack-entering"
  | "stack-active"
  | "stack-exiting";

export interface StackLifecycleState {
  phase: StackPhase;
  requestedStack: StackSelection;
  activeStack: StackSelection;
  renderedStack: StackSelection;
}

export type StackLifecycleAction =
  | { type: "STACK_REQUESTED"; stack: StackSelection }
  | { type: "INTRO_POSITIONED" }
  | { type: "STACK_ENTERED" }
  | { type: "STACK_EXITED" };

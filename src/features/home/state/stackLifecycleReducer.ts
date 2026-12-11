import type {
  StackLifecycleAction,
  StackLifecycleState,
} from "../types/stack.types";

export const initialStackLifecycleState: StackLifecycleState = {
  phase: "neutral",
  requestedStack: "neutral",
  activeStack: "neutral",
  renderedStack: "neutral",
};

export const stackLifecycleReducer = (
  state: StackLifecycleState,
  action: StackLifecycleAction,
): StackLifecycleState => {
  switch (action.type) {
    case "STACK_REQUESTED": {
      if (state.phase === "neutral") {
        if (action.stack === "neutral") {
          return state;
        }

        return {
          ...state,
          phase: "intro-positioning",
          requestedStack: action.stack,
          activeStack: action.stack,
        };
      }
      if (state.phase === "stack-active") {
        if (state.requestedStack === action.stack) {
          return state;
        }

        return {
          ...state,
          phase: "stack-exiting",
          requestedStack: action.stack,
        };
      }
      if (
        state.phase === "intro-positioning" ||
        state.phase === "stack-entering" ||
        state.phase === "stack-exiting"
      ) {
        return {
          ...state,
          requestedStack: action.stack,
        };
      }
      return state;
    }
    case "INTRO_POSITIONED": {
      if (state.phase === "intro-positioning") {
        if (state.requestedStack !== state.activeStack) {
          return {
            ...state,
            activeStack: state.requestedStack,
          };
        }

        if (state.activeStack === "neutral") {
          return initialStackLifecycleState;
        }
        return {
          ...state,
          phase: "stack-entering",
          renderedStack: state.activeStack,
        };
      }
      return state;
    }
    case "STACK_ENTERED": {
      if (state.phase === "stack-entering") {
        if (state.requestedStack !== state.renderedStack) {
          return { ...state, phase: "stack-exiting" };
        }
        return {
          ...state,
          phase: "stack-active",
        };
      }
      return state;
    }
    case "STACK_EXITED": {
      if (state.phase === "stack-exiting") {
        if (state.requestedStack === state.activeStack) {
          return { ...state, phase: "stack-entering" };
        }
        return {
          ...state,
          phase: "intro-positioning",
          activeStack: state.requestedStack,
          renderedStack: "neutral",
        };
      }
      return state;
    }
    default:
      return state;
  }
};

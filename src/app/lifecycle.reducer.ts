import type { LifecycleAction, LifecycleState } from "./lifecycle.types";

export const initialLifecycleState: LifecycleState = {
  phase: "idle",
  requestedSection: null,
  renderedSection: null,
};

export const lifecycleReducer = (
  state: LifecycleState,
  action: LifecycleAction,
): LifecycleState => {
  switch (action.type) {
    case "SECTION_REQUESTED":
      if (state.phase === "idle" && action.section !== null) {
        return {
          ...state,
          phase: "dock-positioning",
          requestedSection: action.section,
        };
      }
      if (state.phase === "section-active" && action.section === null) {
        return { ...state, phase: "section-exiting", requestedSection: null };
      }
      if (
        state.phase === "section-active" &&
        action.section !== null &&
        action.section !== state.renderedSection
      ) {
        return {
          ...state,
          phase: "section-exiting",
          requestedSection: action.section,
        };
      }
      if (state.phase === "dock-positioning" && action.section !== null) {
        return {
          ...state,
          requestedSection: action.section,
        };
      }
      if (state.phase === "dock-positioning" && action.section === null) {
        return {
          ...state,
          phase: "dock-returning",
          requestedSection: null,
        };
      }
      if (state.phase === "dock-returning" && action.section !== null) {
        return {
          ...state,
          phase: "dock-positioning",
          requestedSection: action.section,
        };
      }
      if (state.phase === "section-exiting") {
        return {
          ...state,
          requestedSection: action.section,
        };
      }
      if (state.phase === "section-entering") {
        return {
          ...state,
          requestedSection: action.section,
        };
      }
      return state;
    case "DOCK_POSITIONED":
      if (
        state.phase === "dock-positioning" &&
        state.requestedSection !== null
      ) {
        return {
          ...state,
          phase: "section-entering",
          renderedSection: state.requestedSection,
        };
      }
      return state;
    case "SECTION_ENTERED":
      if (
        state.phase === "section-entering" &&
        state.requestedSection !== state.renderedSection
      ) {
        return {
          ...state,
          phase: "section-exiting",
        };
      }
      if (state.phase === "section-entering") {
        return {
          ...state,
          phase: "section-active",
        };
      }

      return state;
    case "SECTION_EXITED":
      if (
        state.phase === "section-exiting" &&
        state.requestedSection === null
      ) {
        return {
          ...state,
          phase: "dock-returning",
          renderedSection: null,
        };
      }
      if (
        state.phase === "section-exiting" &&
        state.requestedSection !== null
      ) {
        return {
          ...state,
          phase: "section-entering",
          renderedSection: state.requestedSection,
        };
      }
      return state;
    case "DOCK_RETURNED":
      if (state.phase === "dock-returning") {
        return {
          ...state,
          phase: "idle",
        };
      }
      return state;
    default:
      return state;
  }
};

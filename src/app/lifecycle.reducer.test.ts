import { describe, it, expect } from "vitest";
import { lifecycleReducer, initialLifecycleState } from "./lifecycle.reducer";
import type { LifecycleAction, LifecycleState } from "./lifecycle.types";

describe("lifecycleReducer", () => {
  it("should handle SECTION_REQUESTED action when phase is idle and section is not null", () => {
    const initialState = initialLifecycleState;

    const action: LifecycleAction = {
      type: "SECTION_REQUESTED",
      section: "section1",
    };

    const expectedState = {
      phase: "dock-positioning",
      requestedSection: "section1",
      renderedSection: null,
    };

    const newState = lifecycleReducer(initialState, action);
    expect(newState).toEqual(expectedState);
  });

  it("should handle SECTION_REQUESTED action when phase is section-active and section is null", () => {
    const initialState: LifecycleState = {
      phase: "section-active",
      requestedSection: "section1",
      renderedSection: "section1",
    };

    const action: LifecycleAction = {
      type: "SECTION_REQUESTED",
      section: null,
    };

    const expectedState = {
      phase: "section-exiting",
      requestedSection: null,
      renderedSection: "section1",
    };

    const newState = lifecycleReducer(initialState, action);
    expect(newState).toEqual(expectedState);
  });
});

it("should handle DOCK_POSITIONED action when phase is dock-positioning", () => {
  const initialState: LifecycleState = {
    phase: "dock-positioning",
    requestedSection: "projects",
    renderedSection: null,
  };

  const action: LifecycleAction = { type: "DOCK_POSITIONED" };

  const expectedState = {
    phase: "section-entering",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_ENTERED action when phase is section-entering", () => {
  const initialState: LifecycleState = {
    phase: "section-entering",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const action: LifecycleAction = { type: "SECTION_ENTERED" };

  const expectedState = {
    phase: "section-active",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_EXITED action when phase is section-exiting", () => {
  const initialState: LifecycleState = {
    phase: "section-exiting",
    requestedSection: null,
    renderedSection: "projects",
  };

  const action: LifecycleAction = { type: "SECTION_EXITED" };

  const expectedState = {
    phase: "dock-returning",
    requestedSection: null,
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle DOCK_RETURNED action when phase is dock-returning", () => {
  const initialState: LifecycleState = {
    phase: "dock-returning",
    requestedSection: null,
    renderedSection: null,
  };

  const action: LifecycleAction = { type: "DOCK_RETURNED" };

  const expectedState = {
    phase: "idle",
    requestedSection: null,
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle rapid navigation during dock positioning", () => {
  const initialState: LifecycleState = {
    phase: "dock-positioning",
    requestedSection: "projects",
    renderedSection: null,
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "contact",
  };

  const expectedState = {
    phase: "dock-positioning",
    requestedSection: "contact",
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle cancelling during dock positioning", () => {
  const initialState: LifecycleState = {
    phase: "dock-positioning",
    requestedSection: "projects",
    renderedSection: null,
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: null,
  };

  const expectedState = {
    phase: "dock-returning",
    requestedSection: null,
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_REQUESTED action when phase is section-active and section is different from renderedSection", () => {
  const initialState: LifecycleState = {
    phase: "section-active",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "about",
  };

  const expectedState = {
    phase: "section-exiting",
    requestedSection: "about",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_REQUESTED action when phase is dock-positioning and section is not null", () => {
  const initialState: LifecycleState = {
    phase: "dock-positioning",
    requestedSection: "projects",
    renderedSection: null,
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "about",
  };

  const expectedState = {
    phase: "dock-positioning",
    requestedSection: "about",
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_REQUESTED action when phase is dock-returning and section is not null", () => {
  const initialState: LifecycleState = {
    phase: "dock-returning",
    requestedSection: null,
    renderedSection: null,
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "about",
  };

  const expectedState = {
    phase: "dock-positioning",
    requestedSection: "about",
    renderedSection: null,
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_REQUESTED action when phase is section-exiting", () => {
  const initialState: LifecycleState = {
    phase: "section-exiting",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "about",
  };

  const expectedState = {
    phase: "section-exiting",
    requestedSection: "about",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_REQUESTED action when phase is section-entering", () => {
  const initialState: LifecycleState = {
    phase: "section-entering",
    requestedSection: "projects",
    renderedSection: "projects",
  };

  const action: LifecycleAction = {
    type: "SECTION_REQUESTED",
    section: "about",
  };

  const expectedState = {
    phase: "section-entering",
    requestedSection: "about",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_ENTERED action when phase is section-entering and requestedSection is different from renderedSection", () => {
  const initialState: LifecycleState = {
    phase: "section-entering",
    requestedSection: "about",
    renderedSection: "projects",
  };

  const action: LifecycleAction = { type: "SECTION_ENTERED" };

  const expectedState = {
    phase: "section-exiting",
    requestedSection: "about",
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

it("should handle SECTION_ENTERED action when phase is section-entering and requestedSection is null", () => {
  const initialState: LifecycleState = {
    phase: "section-entering",
    requestedSection: null,
    renderedSection: "projects",
  };

  const action: LifecycleAction = { type: "SECTION_ENTERED" };

  const expectedState = {
    phase: "section-exiting",
    requestedSection: null,
    renderedSection: "projects",
  };

  const newState = lifecycleReducer(initialState, action);
  expect(newState).toEqual(expectedState);
});

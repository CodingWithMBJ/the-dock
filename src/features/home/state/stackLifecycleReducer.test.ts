import { describe, it, expect } from "vitest";
import {
  stackLifecycleReducer,
  initialStackLifecycleState,
} from "./stackLifecycleReducer";
import type {
  StackLifecycleAction,
  StackLifecycleState,
} from "../types/stack.types";

describe("stackLifecycleReducer", () => {
  describe("stack requests", () => {
    it("should transition to intro-positioning when Backend is requested from neutral", () => {
      const action: StackLifecycleAction = {
        type: "STACK_REQUESTED",
        stack: "backend",
      };

      const nextState = stackLifecycleReducer(
        initialStackLifecycleState,
        action,
      );

      expect(nextState).toEqual({
        ...initialStackLifecycleState,
        phase: "intro-positioning",
        requestedStack: "backend",
        activeStack: "backend",
      });
    });

    it("should transition to intro-positioning when Frontend is requested from neutral", () => {
      const action: StackLifecycleAction = {
        type: "STACK_REQUESTED",
        stack: "frontend",
      };

      const nextState = stackLifecycleReducer(
        initialStackLifecycleState,
        action,
      );

      expect(nextState).toEqual({
        ...initialStackLifecycleState,
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "frontend",
      });
    });

    it("should ignore a neutral request when already neutral", () => {
      const action: StackLifecycleAction = {
        type: "STACK_REQUESTED",
        stack: "neutral",
      };

      const nextState = stackLifecycleReducer(
        initialStackLifecycleState,
        action,
      );

      expect(nextState).toBe(initialStackLifecycleState);
    });

    it("should update requestedStack during transitional phases without changing the current layout", () => {
      const transitionalPhases: StackLifecycleState["phase"][] = [
        "intro-positioning",
        "stack-entering",
        "stack-exiting",
      ];

      transitionalPhases.forEach((phase) => {
        const transitionalState: StackLifecycleState = {
          phase,
          requestedStack: "backend",
          activeStack: "backend",
          renderedStack: phase === "intro-positioning" ? "neutral" : "backend",
        };

        const action: StackLifecycleAction = {
          type: "STACK_REQUESTED",
          stack: "frontend",
        };

        const nextState = stackLifecycleReducer(transitionalState, action);

        expect(nextState).toEqual({
          ...transitionalState,
          requestedStack: "frontend",
        });
      });
    });

    it("should ignore a request for the already active stack", () => {
      const activeState: StackLifecycleState = {
        phase: "stack-active",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      };

      const action: StackLifecycleAction = {
        type: "STACK_REQUESTED",
        stack: "backend",
      };

      const nextState = stackLifecycleReducer(activeState, action);

      expect(nextState).toBe(activeState);
    });

    it("should ignore INTRO_POSITIONED when the phase is neutral", () => {
      const action: StackLifecycleAction = {
        type: "INTRO_POSITIONED",
      };

      const nextState = stackLifecycleReducer(
        initialStackLifecycleState,
        action,
      );

      expect(nextState).toBe(initialStackLifecycleState);
    });
  });

  describe("complete lifecycles", () => {
    it("should complete the full opening lifecycle", () => {
      const afterRequest = stackLifecycleReducer(initialStackLifecycleState, {
        type: "STACK_REQUESTED",
        stack: "backend",
      });

      expect(afterRequest).toEqual({
        phase: "intro-positioning",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "neutral",
      });

      const afterIntro = stackLifecycleReducer(afterRequest, {
        type: "INTRO_POSITIONED",
      });

      expect(afterIntro).toEqual({
        phase: "stack-entering",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      });

      const afterEnter = stackLifecycleReducer(afterIntro, {
        type: "STACK_ENTERED",
      });

      expect(afterEnter).toEqual({
        phase: "stack-active",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      });
    });

    it("should complete the full closing lifecycle", () => {
      const activeBackendState: StackLifecycleState = {
        phase: "stack-active",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      };

      const afterRequest = stackLifecycleReducer(activeBackendState, {
        type: "STACK_REQUESTED",
        stack: "neutral",
      });

      expect(afterRequest).toEqual({
        phase: "stack-exiting",
        requestedStack: "neutral",
        activeStack: "backend",
        renderedStack: "backend",
      });

      const afterExit = stackLifecycleReducer(afterRequest, {
        type: "STACK_EXITED",
      });

      expect(afterExit).toEqual({
        phase: "intro-positioning",
        requestedStack: "neutral",
        activeStack: "neutral",
        renderedStack: "neutral",
      });

      const afterIntro = stackLifecycleReducer(afterExit, {
        type: "INTRO_POSITIONED",
      });

      expect(afterIntro).toEqual(initialStackLifecycleState);
    });

    it("should complete the full Backend-to-Frontend switching lifecycle", () => {
      const activeBackendState: StackLifecycleState = {
        phase: "stack-active",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      };

      const afterRequest = stackLifecycleReducer(activeBackendState, {
        type: "STACK_REQUESTED",
        stack: "frontend",
      });

      expect(afterRequest).toEqual({
        phase: "stack-exiting",
        requestedStack: "frontend",
        activeStack: "backend",
        renderedStack: "backend",
      });

      const afterExit = stackLifecycleReducer(afterRequest, {
        type: "STACK_EXITED",
      });

      expect(afterExit).toEqual({
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "frontend",
        renderedStack: "neutral",
      });

      const afterIntro = stackLifecycleReducer(afterExit, {
        type: "INTRO_POSITIONED",
      });

      expect(afterIntro).toEqual({
        phase: "stack-entering",
        requestedStack: "frontend",
        activeStack: "frontend",
        renderedStack: "frontend",
      });

      const afterEnter = stackLifecycleReducer(afterIntro, {
        type: "STACK_ENTERED",
      });

      expect(afterEnter).toEqual({
        phase: "stack-active",
        requestedStack: "frontend",
        activeStack: "frontend",
        renderedStack: "frontend",
      });
    });
  });

  describe("interrupted transitions", () => {
    it("should reposition for the latest request when the current positioning finishes", () => {
      const state: StackLifecycleState = {
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "backend",
        renderedStack: "neutral",
      };

      const nextState = stackLifecycleReducer(state, {
        type: "INTRO_POSITIONED",
      });

      expect(nextState).toEqual({
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "frontend",
        renderedStack: "neutral",
      });
    });

    it("should begin exiting when a different stack was requested during emergence", () => {
      const state: StackLifecycleState = {
        phase: "stack-entering",
        requestedStack: "frontend",
        activeStack: "backend",
        renderedStack: "backend",
      };

      const nextState = stackLifecycleReducer(state, {
        type: "STACK_ENTERED",
      });

      expect(nextState).toEqual({
        phase: "stack-exiting",
        requestedStack: "frontend",
        activeStack: "backend",
        renderedStack: "backend",
      });
    });

    it("should re-enter the current stack when it was requested again during collapse", () => {
      const state: StackLifecycleState = {
        phase: "stack-exiting",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      };

      const nextState = stackLifecycleReducer(state, {
        type: "STACK_EXITED",
      });

      expect(nextState).toEqual({
        phase: "stack-entering",
        requestedStack: "backend",
        activeStack: "backend",
        renderedStack: "backend",
      });
    });

    it("should honor a new stack request during a return to neutral", () => {
      const state: StackLifecycleState = {
        phase: "intro-positioning",
        requestedStack: "neutral",
        activeStack: "neutral",
        renderedStack: "neutral",
      };

      const afterRequest = stackLifecycleReducer(state, {
        type: "STACK_REQUESTED",
        stack: "frontend",
      });

      expect(afterRequest).toEqual({
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "neutral",
        renderedStack: "neutral",
      });

      const afterIntro = stackLifecycleReducer(afterRequest, {
        type: "INTRO_POSITIONED",
      });

      expect(afterIntro).toEqual({
        phase: "intro-positioning",
        requestedStack: "frontend",
        activeStack: "frontend",
        renderedStack: "neutral",
      });
    });
  });
});

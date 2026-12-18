import { Moon, Sun } from "lucide-react";

import { useCallback, useEffect, useRef } from "react";

import { navigationItems } from "./data/navigation";

import useTheme from "../theme/useTheme";

import useLongPress from "../../shared/hooks/useLongPress";

import type { OpeningPhase } from "../opening/types/opening.types";

import "./Dock.css";

interface DockProps {
  onSectionSelect: (id: string) => void;
  activeSection: string | null;
  position: "center" | "bottom";
  onPositionComplete: () => void;
  canDrag: boolean;
  isPositioning: boolean;
  openingPhase: OpeningPhase;
  onOpeningPhaseComplete: () => void;
  onReturnToIntro: () => void;
  isReturningToIntro: boolean;
}

const Dock = ({
  onSectionSelect,
  activeSection,
  position,
  onPositionComplete,
  canDrag,
  isPositioning,
  openingPhase,
  onOpeningPhaseComplete,
  onReturnToIntro,
  isReturningToIntro,
}: DockProps) => {
  const { theme, toggleTheme } = useTheme();

  const isOpening = openingPhase !== "complete";

  const isInteractionDisabled = isOpening || isReturningToIntro;

  const {
    progress,
    isHolding,
    handlers: themeHandlers,
  } = useLongPress({
    duration: 5000,
    disabled: isInteractionDisabled,
    onShortPress: toggleTheme,
    onLongPress: onReturnToIntro,
  });

  const isDragging = useRef(false);

  const dragStart = useRef({
    x: 0,
    y: 0,
  });

  const dragOffset = useRef({
    x: 0,
    y: 0,
  });

  const currentOffset = useRef({
    x: 0,
    y: 0,
  });

  const dragBounds = useRef({
    minX: 0,
    maxX: 0,
    minY: 0,
    maxY: 0,
  });

  const dockRef = useRef<HTMLDivElement>(null);

  const activePointerId = useRef<number | null>(null);

  const updateAmbientPosition = useCallback(() => {
    const dock = dockRef.current;

    if (!dock) return;

    const wrapper = dock.closest(".wrapper");

    if (!(wrapper instanceof HTMLElement)) {
      return;
    }

    const dockRect = dock.getBoundingClientRect();

    const wrapperRect = wrapper.getBoundingClientRect();

    const centerX = dockRect.left + dockRect.width / 2 - wrapperRect.left;

    const centerY = dockRect.top + dockRect.height / 2 - wrapperRect.top;

    wrapper.style.setProperty("--ambient-x", `${centerX}px`);

    wrapper.style.setProperty("--ambient-y", `${centerY}px`);
  }, []);

  const resetDrag = useCallback(() => {
    const dock = dockRef.current;

    if (!dock) return;

    if (
      activePointerId.current !== null &&
      dock.hasPointerCapture(activePointerId.current)
    ) {
      dock.releasePointerCapture(activePointerId.current);
    }

    activePointerId.current = null;

    dock.style.removeProperty("transform");

    isDragging.current = false;

    dragStart.current = { x: 0, y: 0 };
    dragOffset.current = { x: 0, y: 0 };
    currentOffset.current = { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 1024px), (pointer: coarse)",
    );

    mediaQuery.addEventListener("change", resetDrag);

    return () => {
      mediaQuery.removeEventListener("change", resetDrag);
    };
  }, [resetDrag]);

  useEffect(() => {
    if (!canDrag || isInteractionDisabled) {
      resetDrag();
    }
  }, [canDrag, isInteractionDisabled, resetDrag]);

  useEffect(() => {
    const isOpeningPositioning =
      openingPhase === "settling" || openingPhase === "return-centering";

    if (isOpening && !isOpeningPositioning) {
      if (openingPhase === "waiting" || openingPhase === "brand-restoring") {
        const wrapper = dockRef.current?.closest(".wrapper");

        if (wrapper instanceof HTMLElement) {
          wrapper.style.setProperty("--ambient-x", "50%");

          wrapper.style.setProperty("--ambient-y", "50%");
        }
      }

      return;
    }

    if (!isPositioning && !isOpeningPositioning) {
      updateAmbientPosition();
      return;
    }

    let frameId: number;

    const trackPosition = () => {
      updateAmbientPosition();

      frameId = requestAnimationFrame(trackPosition);
    };

    frameId = requestAnimationFrame(trackPosition);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isPositioning, isOpening, openingPhase, updateAmbientPosition]);

  useEffect(() => {
    const handleResize = () => {
      const dock = dockRef.current;
      if (!dock) return;
      if (canDrag && !isInteractionDisabled) {
        const pointer = activePointerId.current;
        activePointerId.current = null;
        isDragging.current = false;
        if (pointer !== null && dock.hasPointerCapture(pointer)) {
          dock.releasePointerCapture(pointer);
        }
        const rect = dock.getBoundingClientRect();
        const x =
          currentOffset.current.x +
          Math.max(-rect.left, Math.min(0, window.innerWidth - rect.right));
        const y =
          currentOffset.current.y +
          Math.max(-rect.top, Math.min(0, window.innerHeight - rect.bottom));
        currentOffset.current = { x, y };
        dragOffset.current = { x, y };
        dock.style.transform = `translate(${x}px, ${y}px)`;
      }
      if (!isOpening) updateAmbientPosition();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [canDrag, isInteractionDisabled, isOpening, updateAmbientPosition]);

  const triggerFlash = (element: HTMLDivElement) => {
    if (isInteractionDisabled || isHolding) {
      return;
    }

    element.classList.remove("flash");

    void element.offsetWidth;

    element.classList.add("flash");
  };

  return (
    <div
      className={[
        "dock-position",
        position,
        isPositioning ? "positioning" : "",
        isOpening ? "dock-opening" : "",
        isReturningToIntro ? "dock-returning" : "",
        isHolding ? "dock-holding" : "",
        `dock-opening-${openingPhase}`,
      ]
        .filter(Boolean)
        .join(" ")}
      inert={isInteractionDisabled}
      onTransitionEnd={(event) => {
        if (
          isOpening ||
          event.target !== event.currentTarget ||
          event.propertyName !== "top"
        ) {
          return;
        }

        onPositionComplete();
      }}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) {
          return;
        }

        if (
          openingPhase === "settling" &&
          event.animationName === "dock-opening-settle"
        ) {
          onOpeningPhaseComplete();
        }

        if (
          openingPhase === "return-centering" &&
          event.animationName === "dock-return-center"
        ) {
          onOpeningPhaseComplete();
        }
      }}
    >
      <div
        className={`dock-draggable ${!canDrag ? "resetting" : ""}`}
        ref={dockRef}
        onPointerDown={(event) => {
          if (
            isInteractionDisabled ||
            !event.isPrimary ||
            activePointerId.current !== null ||
            event.button !== 0 ||
            !canDrag
          ) {
            return;
          }

          if (
            window.matchMedia("(max-width: 1024px), (pointer: coarse)").matches
          ) {
            return;
          }

          if ((event.target as Element).closest("button")) {
            return;
          }

          isDragging.current = true;

          event.currentTarget.setPointerCapture(event.pointerId);

          activePointerId.current = event.pointerId;

          dragStart.current = {
            x: event.clientX,
            y: event.clientY,
          };

          const dockRect = event.currentTarget.getBoundingClientRect();

          dragBounds.current = {
            minX: dragOffset.current.x - dockRect.left,

            maxX: dragOffset.current.x + window.innerWidth - dockRect.right,

            minY: dragOffset.current.y - dockRect.top,

            maxY: dragOffset.current.y + window.innerHeight - dockRect.bottom,
          };
        }}
        onPointerMove={(event) => {
          if (
            !isDragging.current ||
            event.pointerId !== activePointerId.current
          ) {
            return;
          }

          const deltaX = event.clientX - dragStart.current.x;

          const deltaY = event.clientY - dragStart.current.y;

          const nextX = dragOffset.current.x + deltaX;

          const nextY = dragOffset.current.y + deltaY;

          const clampedX = Math.max(
            dragBounds.current.minX,
            Math.min(dragBounds.current.maxX, nextX),
          );

          const clampedY = Math.max(
            dragBounds.current.minY,
            Math.min(dragBounds.current.maxY, nextY),
          );

          event.currentTarget.style.transform = `translate(${clampedX}px, ${clampedY}px)`;

          currentOffset.current = {
            x: clampedX,
            y: clampedY,
          };

          updateAmbientPosition();
        }}
        onPointerUp={(event) => {
          if (
            !isDragging.current ||
            event.pointerId !== activePointerId.current
          ) {
            return;
          }

          isDragging.current = false;

          dragOffset.current = {
            ...currentOffset.current,
          };

          activePointerId.current = null;

          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={(event) => {
          if (event.pointerId !== activePointerId.current) {
            return;
          }

          isDragging.current = false;

          dragOffset.current = {
            ...currentOffset.current,
          };

          activePointerId.current = null;
        }}
        onLostPointerCapture={(event) => {
          if (event.pointerId !== activePointerId.current) {
            return;
          }

          isDragging.current = false;

          dragOffset.current = {
            ...currentOffset.current,
          };

          activePointerId.current = null;
        }}
      >
        <div
          className="dock-floatable"
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) {
              return;
            }

            if (
              openingPhase === "theme-positioning" &&
              event.animationName === "dock-theme-position"
            ) {
              onOpeningPhaseComplete();
            }

            if (
              openingPhase === "theme-returning" &&
              event.animationName === "dock-theme-return"
            ) {
              onOpeningPhaseComplete();
            }
          }}
        >
          <div
            className="dock-surface"
            onPointerEnter={(event) => triggerFlash(event.currentTarget)}
            onClick={(event) => {
              if ((event.target as Element).closest(".dock-theme-button")) {
                return;
              }

              triggerFlash(event.currentTarget);
            }}
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget) {
                return;
              }

              if (
                openingPhase === "expanding" &&
                event.animationName === "dock-opening-expand"
              ) {
                onOpeningPhaseComplete();
              }

              if (
                openingPhase === "retracting" &&
                event.animationName === "dock-opening-retract"
              ) {
                onOpeningPhaseComplete();
              }
            }}
          >
            <nav
              aria-label="Main navigation"
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget) {
                  return;
                }

                if (
                  openingPhase === "navigation-revealing" &&
                  event.animationName === "dock-navigation-reveal"
                ) {
                  onOpeningPhaseComplete();
                }
              }}
            >
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  onClick={() => onSectionSelect(item.id)}
                  className={
                    activeSection === item.id
                      ? "dock-button active"
                      : "dock-button"
                  }
                  aria-pressed={activeSection === item.id}
                >
                  <item.icon className="dock-icon" />
                </button>
              ))}
            </nav>

            <button
              {...themeHandlers}
              className={`dock-theme-button ${isHolding ? "holding" : ""}`}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } theme. Hold for five seconds to return to intro.`}
              aria-describedby="theme-button-hint"
              type="button"
              onContextMenu={(event) => event.preventDefault()}
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget) {
                  return;
                }

                if (
                  openingPhase === "theme-revealing" &&
                  event.animationName === "dock-theme-pop"
                ) {
                  onOpeningPhaseComplete();
                }

                if (
                  openingPhase === "theme-hiding" &&
                  event.animationName === "dock-theme-hide"
                ) {
                  onOpeningPhaseComplete();
                }
              }}
            >
              {theme === "dark" ? (
                <Sun className="dock-icon" />
              ) : (
                <Moon className="dock-icon" />
              )}

              {isHolding && (
                <svg
                  className="theme-hold-progress"
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                >
                  <circle
                    className="theme-progress-track"
                    cx="22"
                    cy="22"
                    r="19"
                    pathLength="100"
                  />

                  <circle
                    className="theme-progress-value"
                    cx="22"
                    cy="22"
                    r="19"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset={100 - progress * 100}
                  />
                </svg>
              )}

              <span
                id="theme-button-hint"
                className="theme-button-hint"
                role="tooltip"
              >
                {isHolding
                  ? `Hold for ${Math.max(
                      1,
                      Math.ceil(5 - progress * 5),
                    )}s to return`
                  : "Tap to switch theme · Hold 5s to return"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dock;

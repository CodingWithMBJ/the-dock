import { useEffect, useRef } from "react";

import useTheme from "../../theme/useTheme";

import useLongPress from "../../../shared/hooks/useLongPress";

import type { OpeningExperienceProps } from "../types/opening.types";

import "../styles/OpeningExperience.css";

const OpeningExperience = ({
  phase,
  onPhaseComplete,
  onUnlock,
}: OpeningExperienceProps) => {
  const bubbleRef = useRef<HTMLButtonElement>(null);

  const { theme, toggleTheme } = useTheme();

  const isWaiting = phase === "waiting";

  const { progress, isHolding, handlers } = useLongPress({
    duration: 3000,
    disabled: !isWaiting,
    onShortPress: toggleTheme,
    onLongPress: onUnlock,
  });

  const remainingSeconds = Math.max(0, 3 - progress * 3);

  useEffect(() => {
    if (isWaiting) {
      bubbleRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [isWaiting]);

  const isVisible =
    phase === "brand" ||
    phase === "waiting" ||
    phase === "closing-circle" ||
    phase === "brand-restoring";

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={[
        "opening-experience",
        `opening-${phase}`,
        isHolding ? "opening-holding" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) {
          return;
        }

        const expectedAnimations = {
          brand: "opening-brand-enter",
          "closing-circle": "opening-circle-close",
          "brand-restoring": "opening-brand-restore",
        };

        if (
          phase === "brand" ||
          phase === "closing-circle" ||
          phase === "brand-restoring"
        ) {
          if (event.animationName === expectedAnimations[phase]) {
            onPhaseComplete();
          }
        }
      }}
    >
      <button
        {...handlers}
        ref={bubbleRef}
        type="button"
        className="opening-trigger"
        aria-label={`Switch to ${
          theme === "dark" ? "light" : "dark"
        } theme, or hold for three seconds to unlock profile`}
        aria-describedby={isWaiting ? "opening-instruction" : undefined}
        disabled={!isWaiting}
        onContextMenu={(event) => {
          event.preventDefault();
        }}
      >
        <span className="opening-bubble" aria-hidden="true" />

        <span className="opening-symbol" aria-hidden="true">
          <span className="opening-letter" />
        </span>

        {isWaiting && isHolding && (
          <svg
            className="opening-hold-progress"
            viewBox="0 0 136 136"
            aria-hidden="true"
          >
            <circle
              className="opening-progress-track"
              cx="68"
              cy="68"
              r="65"
              pathLength="100"
            />

            <circle
              className="opening-progress-value"
              cx="68"
              cy="68"
              r="65"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - progress * 100}
            />
          </svg>
        )}
      </button>

      {isWaiting && (
        <button type="button" className="opening-keyboard-unlock" onClick={onUnlock}>
          Unlock profile
        </button>
      )}

      {isWaiting && (
        <div
          id="opening-instruction"
          className={[
            "opening-instruction",
            isHolding ? "opening-instruction-holding" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {isHolding ? (
            <>
              <span className="opening-instruction-primary">
                Keep holding to unlock
              </span>

              <span className="opening-countdown" aria-hidden="true">
                {remainingSeconds.toFixed(1)}s
              </span>
            </>
          ) : (
            <>
              <span className="opening-instruction-secondary">
                Tap to switch theme
              </span>

              <span className="opening-instruction-primary">
                Hold to unlock profile
              </span>

              <span className="opening-instruction-duration">3 seconds</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default OpeningExperience;

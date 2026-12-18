import { useCallback, useState } from "react";

import type { OpeningPhase } from "../types/opening.types";

const nextPhase: Record<OpeningPhase, OpeningPhase> = {
  brand: "waiting",
  waiting: "waiting",
  "closing-circle": "theme-revealing",
  "theme-revealing": "theme-positioning",
  "theme-positioning": "expanding",
  expanding: "navigation-revealing",
  "navigation-revealing": "settling",
  settling: "complete",
  complete: "complete",
  "return-centering": "retracting",
  retracting: "theme-returning",
  "theme-returning": "theme-hiding",
  "theme-hiding": "brand-restoring",
  "brand-restoring": "waiting",
};

const useOpeningSequence = (
  pathname: string,
  prefersReducedMotion: boolean,
) => {
  const [phase, setPhase] = useState<OpeningPhase>(() => {
    if (pathname !== "/") {
      return "complete";
    }

    return prefersReducedMotion ? "waiting" : "brand";
  });

  const isOpening = phase !== "complete";

  if (pathname !== "/" && isOpening) {
    setPhase("complete");
  } else if (
    prefersReducedMotion &&
    phase !== "waiting" &&
    phase !== "complete"
  ) {
    const isReturning = [
      "return-centering",
      "retracting",
      "theme-returning",
      "theme-hiding",
      "brand-restoring",
    ].includes(phase);

    setPhase(phase === "brand" || isReturning ? "waiting" : "complete");
  }

  const completePhase = useCallback(() => {
    setPhase((currentPhase) => nextPhase[currentPhase]);
  }, []);

  const unlockProfile = useCallback(() => {
    setPhase((currentPhase) => {
      if (currentPhase !== "waiting") {
        return currentPhase;
      }

      return prefersReducedMotion ? "complete" : "closing-circle";
    });
  }, [prefersReducedMotion]);

  const returnToIntro = useCallback(() => {
    setPhase((currentPhase) => {
      if (currentPhase !== "complete") {
        return currentPhase;
      }

      return prefersReducedMotion ? "waiting" : "return-centering";
    });
  }, [prefersReducedMotion]);

  return {
    phase,
    isOpening,
    completePhase,
    unlockProfile,
    returnToIntro,
  };
};

export default useOpeningSequence;

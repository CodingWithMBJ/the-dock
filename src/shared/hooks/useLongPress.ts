import { useCallback, useEffect, useRef, useState } from "react";

import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";

interface UseLongPressOptions {
  duration?: number;
  disabled?: boolean;
  onShortPress: () => void;
  onLongPress: () => void;
}

const useLongPress = ({
  duration = 5000,
  disabled = false,
  onShortPress,
  onLongPress,
}: UseLongPressOptions) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const startTime = useRef<number | null>(null);
  const frameId = useRef<number | null>(null);

  const activePointerId = useRef<number | null>(null);
  const activeKey = useRef<string | null>(null);


  const pointerOrigin = useRef({
    x: 0,
    y: 0,
  });

  const disabledRef = useRef(disabled);

  const callbacks = useRef({
    onShortPress,
    onLongPress,
  });

  useEffect(() => {
    disabledRef.current = disabled;
    callbacks.current = {
      onShortPress,
      onLongPress,
    };
  }, [disabled, onShortPress, onLongPress]);

  const clearTracking = useCallback(() => {
    if (frameId.current !== null) {
      cancelAnimationFrame(frameId.current);
    }

    frameId.current = null;
    startTime.current = null;
    activePointerId.current = null;
    activeKey.current = null;
  }, []);

  const cancel = useCallback(() => {
    clearTracking();

    setProgress(0);
    setIsHolding(false);
  }, [clearTracking]);

  const completeLongPress = useCallback(() => {

    cancel();

    if (!disabledRef.current) callbacks.current.onLongPress();
  }, [cancel]);

  const start = useCallback(() => {
    if (disabled || startTime.current !== null) {
      return;
    }

    startTime.current = performance.now();

    setProgress(0);
    setIsHolding(true);

    const updateProgress = (now: number) => {
      if (startTime.current === null) {
        return;
      }

      if (disabledRef.current) {
        cancel();
        return;
      }

      const elapsed = now - startTime.current;

      const nextProgress = Math.min(elapsed / duration, 1);

      setProgress(nextProgress);

      if (nextProgress >= 1) {
        completeLongPress();
        return;
      }

      frameId.current = requestAnimationFrame(updateProgress);
    };

    frameId.current = requestAnimationFrame(updateProgress);
  }, [disabled, duration, completeLongPress, cancel]);

  const finish = useCallback(() => {
    if (startTime.current === null) {
      return;
    }

    const elapsed = performance.now() - startTime.current;

    if (elapsed >= duration) {
      completeLongPress();
      return;
    }

    cancel();

    if (!disabled) {
      callbacks.current.onShortPress();
    }
  }, [cancel, completeLongPress, disabled, duration]);

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (
      disabled ||
      !event.isPrimary ||
      event.button !== 0 ||
      startTime.current !== null
    ) {
      return;
    }

    activePointerId.current = event.pointerId;

    pointerOrigin.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    start();
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (activePointerId.current !== event.pointerId) {
      return;
    }

    const distance = Math.hypot(
      event.clientX - pointerOrigin.current.x,
      event.clientY - pointerOrigin.current.y,
    );

    if (distance > 12) {
      cancel();
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (activePointerId.current === event.pointerId) {
      finish();
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onPointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (activePointerId.current === event.pointerId) {
      cancel();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();

    if (disabled || event.repeat || startTime.current !== null) {
      return;
    }

    activeKey.current = event.key;

    start();
  };

  const onKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();

    if (activeKey.current === event.key) {
      finish();
    }
  };

  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Supports assistive technology activation.
    if (!disabled && event.detail === 0 && startTime.current === null) {
      callbacks.current.onShortPress();
    }
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancel();
      }
    };

    window.addEventListener("blur", cancel);

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("blur", cancel);

      document.removeEventListener("visibilitychange", handleVisibilityChange);

      clearTracking();
    };
  }, [cancel, clearTracking]);

  return {
    progress,
    isHolding,
    cancel,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture: onPointerCancel,
      onKeyDown,
      onKeyUp,
      onClick,
      onBlur: cancel,
    },
  };
};

export default useLongPress;

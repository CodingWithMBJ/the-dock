import { useEffect, type RefObject } from "react";

type Point = { x: number; y: number };
type Light = Point & { rx: number; ry: number };

const clamp = (min: number, value: number, max: number) =>
  Math.min(max, Math.max(min, value));

const useAmbientLight = (lightRef: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const light = lightRef.current;
    const wrapper = light?.closest<HTMLElement>(".wrapper");
    if (!light || !wrapper) return;

    const compact = window.matchMedia("(max-width: 1024px), (pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer: Point | null = null;
    let pointerId: number | null = null;
    let current: Light | null = null;
    let frame = 0;
    let lastTime = 0;

    const clearPointer = () => {
      pointer = null;
      pointerId = null;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || compact.matches || reduced.matches ||
          wrapper.dataset.openingPhase !== "complete") {
        clearPointer();
        return;
      }
      pointer = { x: event.clientX, y: event.clientY };
      pointerId = event.pointerId;
    };

    const resetLight = () => {
      for (const name of ["--light-x", "--light-y", "--light-radius-x", "--light-radius-y"]) {
        light.style.removeProperty(name);
      }
      current = null;
      lastTime = 0;
    };

    const render = (time: number) => {
      frame = 0;
      if (document.hidden) return;
      if (wrapper.dataset.openingPhase !== "complete") {
        clearPointer();
        if (current) resetLight();
      } else {
        const dock = wrapper.querySelector<HTMLElement>(".dock-draggable");
        if (dock) {
          const rect = dock.getBoundingClientRect();
          const bounds = light.getBoundingClientRect();
          const onDock = pointer !== null && pointer.x >= rect.left &&
            pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
          const dragging = pointerId !== null && dock.hasPointerCapture(pointerId);
          const follow = pointer !== null && !compact.matches && !reduced.matches && !onDock && !dragging;
          const point = follow && pointer ? pointer : {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
          const radius = clamp(150, window.innerWidth * 0.16, 240);
          const target: Light = {
            x: point.x - bounds.left,
            y: point.y - bounds.top,
            rx: follow ? radius : compact.matches ? clamp(180, window.innerWidth * 0.6, 320) : clamp(240, window.innerWidth * 0.28, 420),
            ry: follow ? radius : compact.matches ? 100 : 150,
          };
          const dt = lastTime ? Math.min(time - lastTime, 64) : 16;
          const ease = reduced.matches || compact.matches || dragging ? 1 : 1 - Math.exp(-dt / 90);
          const next = current ? {
            x: current.x + (target.x - current.x) * ease,
            y: current.y + (target.y - current.y) * ease,
            rx: current.rx + (target.rx - current.rx) * ease,
            ry: current.ry + (target.ry - current.ry) * ease,
          } : target;
          const write = (name: string, value: number, previous?: number) => {
            if (previous === undefined || Math.round(value * 10) !== Math.round(previous * 10)) {
              light.style.setProperty(name, `${value.toFixed(1)}px`);
            }
          };
          write("--light-x", next.x, current?.x);
          write("--light-y", next.y, current?.y);
          write("--light-radius-x", next.rx, current?.rx);
          write("--light-radius-y", next.ry, current?.ry);
          current = next;
          lastTime = time;
        }
      }
      frame = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      clearPointer();
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        lastTime = 0;
        frame = requestAnimationFrame(render);
      }
    };

    window.addEventListener("pointermove", handleMove);
    document.documentElement.addEventListener("pointerleave", clearPointer);
    window.addEventListener("pointercancel", clearPointer);
    window.addEventListener("blur", clearPointer);
    document.addEventListener("visibilitychange", handleVisibility);
    compact.addEventListener("change", clearPointer);
    reduced.addEventListener("change", clearPointer);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("visibilitychange", handleVisibility);
      compact.removeEventListener("change", clearPointer);
      reduced.removeEventListener("change", clearPointer);
      resetLight();
    };
  }, [lightRef]);
};

export default useAmbientLight;

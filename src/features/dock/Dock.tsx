import { Moon, Sun } from "lucide-react";
import { navigationItems } from "./data/navigation";
import "./Dock.css";
import useTheme from "../theme/useTheme";
import { useEffect, useRef } from "react";

interface DockProps {
  onSectionSelect: (id: string) => void;
  activeSection: string | null;
  position: "center" | "bottom";
  onPositionComplete: () => void;
}

const Dock = ({
  onSectionSelect,
  activeSection,
  position,
  onPositionComplete,
}: DockProps) => {
  const { theme, toggleTheme } = useTheme();

  const isDragging = useRef<boolean>(false);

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

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 1024px), (pointer: coarse)",
    );

    const handleLayoutChange = () => {
      if (dockRef.current) {
        if (
          activePointerId.current !== null &&
          dockRef.current.hasPointerCapture(activePointerId.current)
        ) {
          dockRef.current.releasePointerCapture(activePointerId.current);
        }
        activePointerId.current = null;
        dockRef.current.style.removeProperty("transform");
        isDragging.current = false;
        dragStart.current.x = 0;
        dragStart.current.y = 0;
        dragOffset.current.x = 0;
        dragOffset.current.y = 0;
        currentOffset.current.x = 0;
        currentOffset.current.y = 0;
        const wrapper = dockRef.current.closest(".wrapper");
        if (wrapper instanceof HTMLElement) {
          wrapper.style.removeProperty("--ambient-x");
          wrapper.style.removeProperty("--ambient-y");
        }
      }
    };

    mediaQuery.addEventListener("change", handleLayoutChange);

    return () => {
      mediaQuery.removeEventListener("change", handleLayoutChange);
    };
  }, []);

  const triggerFlash = (element: HTMLDivElement) => {
    element.classList.remove("flash");
    void element.offsetWidth;
    element.classList.add("flash");
  };

  return (
    <div
      className={`dock-position ${position}`}
      onTransitionEnd={(event) => {
        if (event.target !== event.currentTarget) {
          return;
        }

        if (event.propertyName !== "top") {
          return;
        }

        onPositionComplete();
      }}
    >
      <div
        className="dock-draggable"
        ref={dockRef}
        onPointerDown={(event) => {
          if (
            !event.isPrimary ||
            activePointerId.current !== null ||
            event.button !== 0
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

          dragStart.current.x = event.clientX;
          dragStart.current.y = event.clientY;
          const dockRect = event.currentTarget.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;

          const minX = dragOffset.current.x - dockRect.left;
          const maxX = dragOffset.current.x + (viewportWidth - dockRect.right);
          const minY = dragOffset.current.y - dockRect.top;
          const maxY =
            dragOffset.current.y + (viewportHeight - dockRect.bottom);

          dragBounds.current.minX = minX;
          dragBounds.current.maxX = maxX;
          dragBounds.current.minY = minY;
          dragBounds.current.maxY = maxY;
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

          currentOffset.current.x = clampedX;
          currentOffset.current.y = clampedY;

          const wrapper = event.currentTarget.closest(".wrapper");
          if (wrapper instanceof HTMLElement) {
            wrapper.style.setProperty(
              "--ambient-x",
              `calc(50% + ${clampedX}px)`,
            );
            wrapper.style.setProperty(
              "--ambient-y",
              `calc(50% + ${clampedY}px)`,
            );
          }
        }}
        onPointerUp={(event) => {
          if (
            !isDragging.current ||
            event.pointerId !== activePointerId.current
          ) {
            return;
          }
          isDragging.current = false;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          activePointerId.current = null;

          dragOffset.current.x = currentOffset.current.x;
          dragOffset.current.y = currentOffset.current.y;
        }}
        onPointerCancel={(event) => {
          if (event.pointerId !== activePointerId.current) return;
          isDragging.current = false;
          dragOffset.current.x = currentOffset.current.x;
          dragOffset.current.y = currentOffset.current.y;
          activePointerId.current = null;
        }}
        onLostPointerCapture={(event) => {
          if (event.pointerId !== activePointerId.current) return;
          isDragging.current = false;
          dragOffset.current.x = currentOffset.current.x;
          dragOffset.current.y = currentOffset.current.y;
          activePointerId.current = null;
        }}
      >
        <div className="dock-floatable">
          <div
            className="dock-surface"
            onPointerEnter={(event) => triggerFlash(event.currentTarget)}
            onClick={(event) => triggerFlash(event.currentTarget)}
          >
            <nav aria-label="Main navigation">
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
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              type="button"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="dock-icon" />
              ) : (
                <Moon className="dock-icon" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dock;

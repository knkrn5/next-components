"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";

export interface VerticalRollingCardsProps {
  /** Each direct child becomes one item in the rolling stack. */
  children: ReactNode;
  autoScrollInterval?: number;
  cardHeight?: number;
  wheelThreshold?: number;
  pauseOnHover?: boolean;
  className?: string;
  itemClassName?: string;
  ariaLabel?: string;
}

const TRANSITION_MS = 620;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const VISIBLE_SIDE_CARDS = 2;

function wrap(index: number, length: number) {
  return ((index % length) + length) % length;
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const subscribeToReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia(reducedMotionQuery).matches;

/** Small local replacement for Motion's useReducedMotion. */
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

export default function VerticalRollingCards({
  children,
  autoScrollInterval = 3000,
  cardHeight = 240,
  wheelThreshold = 32,
  pauseOnHover = true,
  className = "",
  itemClassName = "",
  ariaLabel = "Vertical rolling cards",
}: VerticalRollingCardsProps) {
  // This is deliberately unbounded. The visible cards use virtual positions,
  // so crossing the first/last item never causes a visual jump.
  const [position, setPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const wheelAmount = useRef(0);
  const wheelResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);
  const reduceMotion = useReducedMotion();

  const items = useMemo(() => Children.toArray(children), [children]);
  const itemCount = items.length;
  const activeIndex = itemCount ? wrap(position, itemCount) : 0;
  const stageHeight = Math.round(cardHeight * 2.05);
  const centerTop = (stageHeight - cardHeight) / 2;

  const virtualCards = useMemo(
    () =>
      Array.from(
        { length: VISIBLE_SIDE_CARDS * 2 + 1 },
        (_, index) => position + index - VISIBLE_SIDE_CARDS
      ),
    [position]
  );

  const move = useCallback(
    (direction: 1 | -1) => {
      if (itemCount < 2 || locked.current) return;

      setPosition((current) => current + direction);

      if (!reduceMotion) {
        locked.current = true;
        if (unlockTimer.current) clearTimeout(unlockTimer.current);
        unlockTimer.current = setTimeout(() => {
          locked.current = false;
        }, TRANSITION_MS);
      }
    },
    [itemCount, reduceMotion]
  );

  useEffect(() => {
    if (
      itemCount < 2 ||
      autoScrollInterval <= 0 ||
      (pauseOnHover && isHovered)
    ) {
      return;
    }

    const timer = setTimeout(() => move(1), autoScrollInterval);
    return () => clearTimeout(timer);
  }, [autoScrollInterval, isHovered, itemCount, move, pauseOnHover, position]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || itemCount < 2) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      wheelAmount.current += event.deltaY;

      if (wheelResetTimer.current) clearTimeout(wheelResetTimer.current);
      wheelResetTimer.current = setTimeout(() => {
        wheelAmount.current = 0;
      }, 140);

      if (Math.abs(wheelAmount.current) < wheelThreshold) return;

      const direction: 1 | -1 = wheelAmount.current > 0 ? 1 : -1;
      wheelAmount.current = 0;
      move(direction);
    };

    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [itemCount, move, wheelThreshold]);

  useEffect(
    () => () => {
      if (wheelResetTimer.current) clearTimeout(wheelResetTimer.current);
      if (unlockTimer.current) clearTimeout(unlockTimer.current);
    },
    []
  );

  if (!items[activeIndex]) {
    return (
      <div
        className={`grid place-items-center text-sm text-zinc-500 ${className}`}
        style={{ height: cardHeight }}
      >
        No cards to display.
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      tabIndex={0}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          move(1);
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          move(-1);
        }
      }}
      className={`relative mx-auto w-full touch-pan-y overflow-hidden outline-none select-none ${className}`}
      style={{ height: stageHeight, perspective: "1200px" }}
    >
      <div className="absolute inset-0">
        {virtualCards.map((virtualPosition) => {
          const offset = virtualPosition - position;
          const absoluteOffset = Math.abs(offset);
          const itemIndex = wrap(virtualPosition, itemCount);
          const item = items[itemIndex];

          // Points on an imaginary cylinder. As position changes, every card
          // follows this same curved path instead of fading between two panels.
          const angle = offset * 27;
          const angleInRadians = (angle * Math.PI) / 180;
          const radius = cardHeight * 1.02;
          const y = Math.sin(angleInRadians) * radius;
          const z = (Math.cos(angleInRadians) - 1) * radius;
          const scale = 1 - absoluteOffset * 0.035;
          const opacity =
            absoluteOffset === 0 ? 1 : absoluteOffset === 1 ? 0.82 : 0.38;

          const cardStyle: CSSProperties = {
            transform: `translate3d(0px, ${y}px, ${z}px) rotateX(${-angle}deg) scale(${scale})`,
            opacity,
            transformOrigin: "50% 50%",
            transition: reduceMotion
              ? "none"
              : `transform ${TRANSITION_MS}ms ${EASE}, opacity ${TRANSITION_MS}ms ${EASE}`,
          };

          return (
            <div
              key={virtualPosition}
              className="absolute inset-x-3 sm:inset-x-6"
              style={{
                top: centerTop,
                height: cardHeight,
                zIndex: 20 - absoluteOffset,
                isolation: "isolate",
                perspective: "1200px",
              }}
            >
              <div
                aria-hidden={offset !== 0}
                className={`h-full [backface-visibility:hidden] ${itemClassName}`.trim()}
                style={cardStyle}
              >
                {item}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute right-1 bottom-1/2 z-40 flex translate-y-1/2 flex-col gap-1.5">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to item ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => {
              if (index === activeIndex || locked.current) return;
              const forward = wrap(index - activeIndex, itemCount);
              const backward = wrap(activeIndex - index, itemCount);
              setPosition(
                (current) =>
                  current + (forward <= backward ? forward : -backward)
              );
            }}
            className={`rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "h-5 w-1.5 bg-zinc-900"
                : "size-1.5 bg-zinc-300 hover:bg-zinc-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

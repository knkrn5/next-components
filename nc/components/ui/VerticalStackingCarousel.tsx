"use client";

import {
  Children,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

export interface VerticalStackingCarouselProps {
  customElement?: ReactNode;
  children: ReactNode;
  className?: string;
  stackClassName?: string;
  cardClassName?: string;
  vhPerCard?: number;
  showProgress?: boolean;
  transitionHalfWidth?: number;
}

export interface VerticalStackingCarouselViewportHandle {
  setProgress: (progress: number) => void;
}

type VerticalStackingCarouselViewportProps = Pick<
  VerticalStackingCarouselProps,
  | "customElement"
  | "children"
  | "stackClassName"
  | "cardClassName"
  | "showProgress"
  | "transitionHalfWidth"
>;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const smoothstep = (start: number, end: number, value: number) => {
  const progress = clamp((value - start) / (end - start), 0, 1);
  return progress * progress * (3 - 2 * progress);
};

const VerticalStackingCarouselViewport = forwardRef<
  VerticalStackingCarouselViewportHandle,
  VerticalStackingCarouselViewportProps
>(function VerticalStackingCarouselViewport(
  {
    customElement,
    children,
    stackClassName = "",
    cardClassName = "",
    showProgress = true,
    transitionHalfWidth = 0.045,
  },
  ref,
) {
  const cards = useMemo(() => Children.toArray(children), [children]);
  const progressRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useImperativeHandle(
    ref,
    () => ({
      setProgress(progress) {
        const normalizedProgress = clamp(progress, 0, 1);

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${normalizedProgress})`;
        }

        let stackProgress = 0;
        for (let index = 1; index < cards.length; index += 1) {
          const transitionCenter = index / cards.length;
          stackProgress += smoothstep(
            transitionCenter - transitionHalfWidth,
            transitionCenter + transitionHalfWidth,
            normalizedProgress,
          );
        }

        cardRefs.current.forEach((card, index) => {
          if (!card) return;

          const position = index - stackProgress;
          const isIncoming = position > 0;
          const stackDepth = Math.max(-position, 0);
          const incomingDistance = clamp(position, 0, 1);
          const translateY = isIncoming
            ? -112 * incomingDistance
            : Math.min(stackDepth * 2.8, 8.4);
          const translateZ = isIncoming
            ? -90 * incomingDistance
            : -Math.min(stackDepth * 68, 204);
          const rotateX = isIncoming
            ? -14 * incomingDistance
            : Math.min(stackDepth * 2.4, 7.2);
          const scale = isIncoming
            ? 1 - incomingDistance * 0.04
            : 1 - Math.min(stackDepth * 0.035, 0.105);
          const opacity = isIncoming
            ? clamp(1 - incomingDistance * 1.35, 0, 1)
            : 1;

          card.style.opacity = opacity.toFixed(3);
          card.style.visibility = opacity > 0.001 ? "visible" : "hidden";
          card.style.zIndex = String(index + 1);
          card.style.transform = `translate3d(0, ${translateY.toFixed(
            2,
          )}%, ${translateZ.toFixed(2)}px) rotateX(${rotateX.toFixed(
            2,
          )}deg) scale(${scale.toFixed(4)})`;
        });
      },
    }),
    [cards.length, transitionHalfWidth],
  );

  return (
    <div className={`relative isolate overflow-hidden ${stackClassName}`}>
      {/* To add any custom element at the top */}
      {customElement}

      <ol className="absolute inset-0 [perspective-origin:50%_42%] [perspective:1200px] transform-3d">
        {cards.map((card, index) => (
          <li
            key={index}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className={`invisible absolute inset-0 flex origin-bottom items-center justify-center opacity-0 will-change-transform [backface-visibility:hidden] transform-3d ${cardClassName}`}
          >
            {card}
          </li>
        ))}
      </ol>

      {showProgress ? (
        <div className="pointer-events-none absolute inset-x-[clamp(1.25rem,4vw,4rem)] bottom-[clamp(1.25rem,3vw,2.5rem)] z-20">
          <div className="h-0.5 overflow-hidden rounded-full bg-current/15">
            <div
              ref={progressRef}
              className="h-full origin-left rounded-full bg-current will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
});

export default function VerticalStackingCarousel({
  customElement,
  children,
  className = "",
  stackClassName = "",
  cardClassName = "",
  vhPerCard = 70,
  showProgress = true,
  transitionHalfWidth = 0.045,
}: VerticalStackingCarouselProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<VerticalStackingCarouselViewportHandle>(null);
  const rafId = useRef<number | null>(null);
  const cardCount = Children.count(children);
  const sectionHeight = Math.max(cardCount - 1, 0) * vhPerCard + 100;

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const progress =
        scrollableDistance > 0
          ? clamp(-rect.top / scrollableDistance, 0, 1)
          : 0;

      stackRef.current?.setProgress(progress);
      rafId.current = null;
    };

    const scheduleUpdate = () => {
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={{ height: `${sectionHeight}vh` }}
    >
      <VerticalStackingCarouselViewport
        ref={stackRef}
        customElement={customElement}
        stackClassName={`sticky top-0 h-screen w-full ${stackClassName}`}
        cardClassName={cardClassName}
        showProgress={showProgress}
        transitionHalfWidth={transitionHalfWidth}
      >
        {children}
      </VerticalStackingCarouselViewport>
    </section>
  );
}

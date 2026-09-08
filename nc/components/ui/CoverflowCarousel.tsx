"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import {
  Children,
  isValidElement,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export type CoverflowCarouselDirection = "horizontal" | "vertical";

export interface CoverflowCarouselProps {
  children: ReactNode;
  direction?: CoverflowCarouselDirection;
  depth?: number;
  rotate?: number;
  scale?: number;
  stretch?: number;
  slideToClickedSlide?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  transitionDuration?: number;
  className?: string;
  slideClassName?: string;
  activeSlideClassName?: string;
  inactiveSlideClassName?: string;
}

export default function CoverflowCarousel({
  children,
  direction = "horizontal",
  depth = 122,
  rotate = 25,
  scale = 1,
  stretch = 26,
  slideToClickedSlide = true,
  loop = true,
  autoplay = true,
  autoplayDelay = 3000,
  transitionDuration = 600,
  className = "",
  slideClassName,
  activeSlideClassName,
  inactiveSlideClassName,
}: CoverflowCarouselProps) {
  const slides = Children.toArray(children);
  const isHorizontal = direction === "horizontal";
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef<{ startPosition: number; dragging: boolean }>({
    startPosition: 0,
    dragging: false,
  });

  const resolvedSlideClassName =
    slideClassName ??
    (isHorizontal
      ? "h-86 w-60 overflow-hidden rounded-lg"
      : "h-60 w-86 overflow-hidden rounded-lg");
  const resolvedActiveSlideClassName =
    activeSlideClassName ??
    (isHorizontal
      ? "animate-pulse-brightness shadow-[0_40px_80px_rgba(0,0,0,0.75)]"
      : "shadow-[0_40px_80px_rgba(0,0,0,0.75)]");
  const resolvedInactiveSlideClassName =
    inactiveSlideClassName ?? (isHorizontal ? "grayscale" : "");

  const goTo = useCallback(
    (index: number) => {
      if (slides.length === 0) return;

      const nextIndex = loop
        ? ((index % slides.length) + slides.length) % slides.length
        : Math.max(0, Math.min(slides.length - 1, index));

      setActiveIndex(nextIndex);
    },
    [loop, slides.length]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const previous = useCallback(
    () => goTo(activeIndex - 1),
    [activeIndex, goTo]
  );

  useEffect(() => {
    if (!autoplay || slides.length < 2) return;

    const timer = window.setTimeout(next, autoplayDelay);
    return () => window.clearTimeout(timer);
  }, [autoplay, autoplayDelay, next, slides.length]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const isPreviousKey = isHorizontal
      ? event.key === "ArrowLeft"
      : event.key === "ArrowUp";
    const isNextKey = isHorizontal
      ? event.key === "ArrowRight"
      : event.key === "ArrowDown";

    if (isPreviousKey) {
      event.preventDefault();
      previous();
    } else if (isNextKey) {
      event.preventDefault();
      next();
    }
  };

  const getPointerPosition = (
    event: ReactPointerEvent<HTMLDivElement>
  ): number => (isHorizontal ? event.clientX : event.clientY);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragState.current = {
      startPosition: getPointerPosition(event),
      dragging: true,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;

    const distance =
      getPointerPosition(event) - dragState.current.startPosition;

    if (distance > 50) previous();
    else if (distance < -50) next();

    dragState.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerCancel = () => {
    dragState.current.dragging = false;
  };

  const getSlideStyle = (index: number): CSSProperties => {
    let offset = index - activeIndex;

    if (loop) {
      if (offset > slides.length / 2) offset -= slides.length;
      if (offset < -slides.length / 2) offset += slides.length;
    }

    const absoluteOffset = Math.abs(offset);
    const directionSign = Math.sign(offset);
    const translation = offset * stretch + directionSign * absoluteOffset * 40;
    const translateZ = -depth * absoluteOffset;
    const rotation = -directionSign * rotate * Math.min(absoluteOffset, 1);
    const slideScale =
      offset === 0 ? 1 : Math.min(1, scale) - absoluteOffset * 0.06;
    const directionalTransform = isHorizontal
      ? `translateX(${translation}px) translateZ(${translateZ}px) rotateY(${rotation}deg)`
      : `translateY(${translation}px) translateZ(${translateZ}px) rotateX(${rotation}deg)`;

    return {
      transform: `${directionalTransform} scale(${Math.max(0.6, slideScale)})`,
      opacity: absoluteOffset > 3 ? 0 : 1 - absoluteOffset * 0.15,
      zIndex: 100 - absoluteOffset,
      transitionDuration: `${transitionDuration}ms`,
    };
  };

  const containerSizeClassName = isHorizontal ? "h-105" : "h-[min(90vh,46rem)]";
  const touchActionClassName = isHorizontal ? "touch-pan-y" : "touch-pan-x";
  const previousButtonClassName = isHorizontal
    ? "top-1/2 left-5 -translate-y-1/2"
    : "top-5 left-1/2 -translate-x-1/2";
  const nextButtonClassName = isHorizontal
    ? "top-1/2 right-5 -translate-y-1/2"
    : "bottom-5 left-1/2 -translate-x-1/2";
  const indicatorsClassName = isHorizontal
    ? "bottom-4 left-1/2 -translate-x-1/2 flex-row"
    : "top-1/2 right-4 -translate-y-1/2 flex-col";

  return (
    <div
      role="region"
      aria-label={`${direction} slide carousel`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`relative flex w-full items-center justify-center overflow-hidden perspective-distant perspective-origin-center ${containerSizeClassName} ${className}`}
    >
      <div
        className={`relative flex size-full items-center justify-center transform-3d ${touchActionClassName}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {slides.map((slide, index) => (
          <div
            key={
              isValidElement(slide) && slide.key !== null ? slide.key : index
            }
            aria-label={`Slide ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`absolute cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition-[transform,opacity,filter] ease-in-out transform-3d ${resolvedSlideClassName} ${index === activeIndex ? resolvedActiveSlideClassName : resolvedInactiveSlideClassName}`}
            style={getSlideStyle(index)}
            onClick={() => slideToClickedSlide && goTo(index)}
          >
            {slide}
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        disabled={slides.length < 2}
        onClick={previous}
        className={`absolute z-110 flex size-11 cursor-pointer items-center justify-center rounded-full bg-glassMorph-primary text-primary-inverted backdrop-blur-sm hover:bg-glassMorph-secondary disabled:pointer-events-none disabled:opacity-40 ${previousButtonClassName}`}
      >
        {isHorizontal ? (
          <ChevronLeft aria-hidden="true" className="size-5" />
        ) : (
          <ChevronUp aria-hidden="true" className="size-5" />
        )}
      </button>

      <button
        type="button"
        aria-label="Next slide"
        disabled={slides.length < 2}
        onClick={next}
        className={`absolute z-110 flex size-11 cursor-pointer items-center justify-center rounded-full bg-glassMorph-primary text-primary-inverted backdrop-blur-sm hover:bg-glassMorph-secondary disabled:pointer-events-none disabled:opacity-40 ${nextButtonClassName}`}
      >
        {isHorizontal ? (
          <ChevronRight aria-hidden="true" className="size-5" />
        ) : (
          <ChevronDown aria-hidden="true" className="size-5" />
        )}
      </button>

      <div
        className={`absolute z-110 flex items-center justify-center gap-1 ${indicatorsClassName}`}
      >
        {slides.map((slide, index) => (
          <button
            type="button"
            key={
              isValidElement(slide) && slide.key !== null ? slide.key : index
            }
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => goTo(index)}
            className={`cursor-pointer rounded-full ${
              index === activeIndex ? "size-2.5 bg-white" : "size-2 bg-white/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

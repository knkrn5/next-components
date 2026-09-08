"use client";

import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, ReactNode } from "react";

interface PolaroidStackSliderProps {
  children: ReactNode;
  loop?: boolean;
  autoSlide?: boolean;
  autoSlideInterval?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
}

export default function SideSlider({
  children,
  loop = true,
  autoSlide = false,
  autoSlideInterval,
  autoplay = false,
  autoplayDelay = 3500,
}: PolaroidStackSliderProps) {
  const slides = Children.toArray(children);
  const slideCount = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentIndex = Math.min(activeIndex, Math.max(slideCount - 1, 0));
  const [activeCardHeight, setActiveCardHeight] = useState(0);
  const activeCardRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldAutoSlide = autoSlide || autoplay;
  const slideInterval = autoSlideInterval ?? autoplayDelay;

  const goTo = useCallback(
    (index: number) => {
      if (!slideCount) return;

      const nextIndex = loop
        ? ((index % slideCount) + slideCount) % slideCount
        : Math.max(0, Math.min(slideCount - 1, index));

      setActiveIndex(nextIndex);
    },
    [loop, slideCount],
  );

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  useEffect(() => {
    if (!shouldAutoSlide || slideCount < 2) return;

    const id = window.setInterval(next, slideInterval);
    return () => window.clearInterval(id);
  }, [next, shouldAutoSlide, slideCount, slideInterval]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  useEffect(() => {
    const activeCard = activeCardRef.current;
    if (!activeCard) return;

    const updateHeight = () => {
      setActiveCardHeight(activeCard.offsetHeight);
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(activeCard);

    return () => resizeObserver.disconnect();
  }, [currentIndex]);

  const getOffset = (index: number) => {
    let offset = index - currentIndex;

    if (loop && slideCount > 1) {
      if (offset > slideCount / 2) offset -= slideCount;
      if (offset < -slideCount / 2) offset += slideCount;
    }

    return offset;
  };

  const getCardStyle = (offset: number): CSSProperties => {
    const distance = Math.min(Math.abs(offset), 3);
    const direction = Math.sign(offset);
    const isActive = offset === 0;

    const rotate = isActive ? 0 : direction * (4 + distance * 1.5);
    const scale = isActive ? 1 : 1 - distance * 0.08;
    const opacity = distance > 2 ? 0 : isActive ? 1 : 0.82;

    return {
      opacity,
      zIndex: 30 - distance,
      transform: `translateX(calc(-50% + ${offset * 72}px)) translateY(${distance * 12}px) rotate(${rotate}deg) scale(${scale})`,
      transition:
        "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, filter 320ms ease, box-shadow 320ms ease",
    } as CSSProperties;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const diff = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(diff) < 40) return;
    if (diff < 0) next();
    else prev();
  };

  if (!slideCount) return null;

  return (
    <div
      className=" h-full relative w-full flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStartX.current = null;
      }}
    >
      <button
        className="absolute left-2 sm:left-4 z-40 flex size-10 items-center justify-center rounded-full bg-glassMorph-primary text-3xl leading-none text-primary-inverted shadow-md backdrop-blur-md cursor-pointer hover:bg-glassMorph-secondary"
        onClick={prev}
        disabled={!loop && currentIndex === 0}
        aria-label="Previous"
      >
        &lsaquo;
      </button>

      <div
        className="relative w-full transition-[height] duration-300"
        style={{
          height: activeCardHeight ? `${activeCardHeight + 48}px` : undefined,
        }}
      >
        {slides.map((slide, index) => {
          const offset = getOffset(index);
          const isActive = offset === 0;
          const isHidden = Math.abs(offset) > 2;

          return (
            <div
              key={isValidElement(slide) && slide.key != null ? slide.key : index}
              ref={isActive ? activeCardRef : undefined}
              className={`absolute top-0 left-1/2 ${isActive ? "shadow-[0_22px_48px_rgba(0,0,0,0.24)]" : "saturate-[0.62] brightness-[0.94]"} ${
                isHidden ? "pointer-events-none" : ""
              }`}
              style={getCardStyle(offset)}
              onClick={() => !isActive && goTo(index)}
              aria-hidden={isHidden}
            >
              {slide}
            </div>
          );
        })}
      </div>

      <button
        className="absolute right-2 sm:right-4 z-40 flex size-10 items-center justify-center rounded-full bg-glassMorph-primary text-3xl leading-none text-primary-inverted backdrop-blur-md cursor-pointer hover:bg-glassMorph-secondary"
        onClick={next}
        disabled={!loop && currentIndex === slideCount - 1}
        aria-label="Next"
      >
        &rsaquo;
      </button>

      <div className="absolute bottom-1 z-40 flex justify-center gap-1">
        {slides.map((slide, index) => (
          <button
            key={isValidElement(slide) && slide.key != null ? slide.key : index}
            className={`size-2  rounded-full transition-[background,transform] duration-200 cursor-pointer ${index === currentIndex ? "bg-glassMorph-secondary scale-125" : "bg-glassMorph-primary"}`}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

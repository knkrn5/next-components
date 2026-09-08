"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
} from "react";

export interface FloatingCarouselProps {
  /** Each direct child becomes one item on the rotating orbit. */
  children: ReactNode;
  /** Number of times to repeat all children around the orbit. */
  itemRepeat?: number;
  /** Resting rotation speed in degrees per second. Use a negative value to reverse it. */
  rotationSpeed?: number;
  /** Fixed horizontal orbit radius. By default it responds to the container width. */
  horizontalRadius?: number;
  /** Fixed vertical orbit radius. By default it responds to the container height. */
  verticalRadius?: number;
  /** Scale of an item at the back of the orbit. */
  backScale?: number;
  /** Opacity of an item at the back of the orbit. */
  backOpacity?: number;
  /** Maximum item tilt in degrees. */
  tilt?: number;
  /** Brightness of an item at the back of the orbit. */
  backBrightness?: number;
  className?: string;
  itemClassName?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  /** Optional custom content rendered inside the carousel. */
  customElement?: ReactNode;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function FloatingCarousel({
  children,
  itemRepeat = 1,
  rotationSpeed = 7,
  horizontalRadius,
  verticalRadius,
  backScale = 0.72,
  backOpacity = 0.38,
  tilt = 5,
  backBrightness = 0.58,
  className = "",
  itemClassName = "",
  style,
  ariaLabel = "Rotating carousel",
  customElement,
}: FloatingCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const frameRef = useRef<number | null>(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(rotationSpeed);
  const scrollBoostRef = useRef(0);
  const lastFrameRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });
  const dragRef = useRef({ active: false, x: 0, time: 0 });
  const reduceMotionRef = useRef(false);
  const activeItemRef = useRef(-1);

  const items = useMemo(() => Children.toArray(children), [children]);
  const repeatedItems = useMemo(() => {
    const repeatCount = clamp(Math.round(itemRepeat), 1, 8);

    return Array.from({ length: repeatCount }, (_, repeatIndex) =>
      items.map((item, itemIndex) => ({
        item,
        key: `${repeatIndex}-${itemIndex}`,
      })),
    ).flat();
  }, [itemRepeat, items]);

  const renderWheel = useCallback(() => {
    const count = repeatedItems.length;
    if (!count) return;

    const { width, height } = sizeRef.current;
    const radiusX = horizontalRadius ?? Math.min(width * 0.39, 480);
    const radiusY = verticalRadius ?? Math.min(height * 0.28, 165);
    const normalizedBackScale = clamp(backScale, 0, 1);
    const normalizedBackOpacity = clamp(backOpacity, 0, 1);
    const normalizedBackBrightness = clamp(backBrightness, 0, 1);
    let frontIndex = 0;
    let frontDepth = -1;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;

      const degrees = angleRef.current + (index * 360) / count;
      const radians = (degrees * Math.PI) / 180;
      const x = Math.cos(radians) * radiusX;
      const y = Math.sin(radians) * radiusY;
      const depth = (Math.sin(radians) + 1) / 2;
      const scale = normalizedBackScale + depth * (1 - normalizedBackScale);
      const opacity =
        normalizedBackOpacity + depth * (1 - normalizedBackOpacity);
      const itemTilt = Math.cos(radians) * tilt;
      const brightness =
        normalizedBackBrightness + depth * (1 - normalizedBackBrightness);

      if (depth > frontDepth) {
        frontDepth = depth;
        frontIndex = index;
      }

      item.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotate(${itemTilt}deg) scale(${scale})`;
      item.style.opacity = `${opacity}`;
      item.style.zIndex = `${Math.round(depth * 100) + 1}`;
      item.style.filter = `brightness(${brightness})`;
    });

    const activeItem = itemRefs.current[frontIndex];

    if (activeItemRef.current !== frontIndex) {
      const previousItem = itemRefs.current[activeItemRef.current];
      previousItem?.removeAttribute("data-active");
      previousItem?.removeAttribute("aria-current");

      activeItem?.setAttribute("data-active", "true");
      activeItem?.setAttribute("aria-current", "true");
      activeItemRef.current = frontIndex;
    }
  }, [
    backBrightness,
    backOpacity,
    backScale,
    horizontalRadius,
    repeatedItems.length,
    tilt,
    verticalRadius,
  ]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !repeatedItems.length) return;

    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const updateSize = () => {
      const rect = root.getBoundingClientRect();
      sizeRef.current = { width: rect.width, height: rect.height };
      renderWheel();
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(root);
    updateSize();

    if (!reduceMotionRef.current) {
      const animate = (time: number) => {
        const delta = lastFrameRef.current
          ? Math.min((time - lastFrameRef.current) / 1000, 0.05)
          : 0;
        lastFrameRef.current = time;

        if (!dragRef.current.active) {
          scrollBoostRef.current *= Math.pow(0.075, delta);
          const direction = rotationSpeed < 0 ? -1 : 1;
          const targetVelocity =
            rotationSpeed + direction * scrollBoostRef.current;
          velocityRef.current +=
            (targetVelocity - velocityRef.current) * Math.min(1, delta * 2.8);
          angleRef.current += velocityRef.current * delta;
        }

        renderWheel();
        frameRef.current = requestAnimationFrame(animate);
      };

      frameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      resizeObserver.disconnect();
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
      lastFrameRef.current = 0;
    };
  }, [renderWheel, repeatedItems.length, rotationSpeed]);

  useEffect(() => {
    velocityRef.current = rotationSpeed;
  }, [rotationSpeed]);

  const handleWheel = (event: ReactWheelEvent<HTMLElement>) => {
    if (reduceMotionRef.current) return;
    scrollBoostRef.current = clamp(
      scrollBoostRef.current + Math.abs(event.deltaY) * 0.055,
      0,
      95,
    );
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotionRef.current) return;
    dragRef.current = {
      active: true,
      x: event.clientX,
      time: performance.now(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current.active) return;

    const now = performance.now();
    const deltaX = event.clientX - dragRef.current.x;
    const deltaTime = Math.max(now - dragRef.current.time, 8);
    const degreesPerPixel = 0.24;

    angleRef.current += deltaX * degreesPerPixel;
    velocityRef.current = clamp(
      (deltaX * degreesPerPixel * 1000) / deltaTime,
      -130,
      130,
    );
    dragRef.current.x = event.clientX;
    dragRef.current.time = now;
    renderWheel();
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (!repeatedItems.length) return null;

  return (
    <section
      ref={rootRef}
      className={`relative isolate min-h-[clamp(33.75rem,62vw,37.25rem)] w-full touch-pan-y cursor-grab overflow-hidden select-none active:cursor-grabbing ${className}`.trim()}
      style={style}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      {customElement}

      <div className="absolute inset-0 z-1 perspective-[1000px]">
        {repeatedItems.map(({ item, key }, index) => (
          <div
            key={key}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className={`absolute top-1/2 left-1/2 inline-block origin-center will-change-[transform,opacity,filter] ${itemClassName}`.trim()}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

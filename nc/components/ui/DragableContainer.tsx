"use client";

import useMakeContainerDragable from "@/hooks/useMakeContainerDragable";
import { useRef} from "react";

type DragableContainerProp = Readonly<{
  twSliderContainerStyles?: string;
  twSliderStyles?: string;
  children: React.ReactNode;
}>;

export default function DragableContainer({
  twSliderContainerStyles,
  twSliderStyles,
  children,
}: DragableContainerProp) {
  const sliderRef = useRef<HTMLDivElement>(null);
  useMakeContainerDragable(sliderRef);

  return (
    <div className={` ${twSliderContainerStyles} `}>
      {/* Draggable Slider */}
      <div
        ref={sliderRef}
        className={`flex overflow-x-auto cursor-grab active:cursor-grabbing flex-nowrap ${twSliderStyles}`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {children}
      </div>
    </div>
  );
}

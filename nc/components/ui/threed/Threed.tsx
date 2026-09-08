import { Children, type ReactNode } from "react";

export type ThreedProps = {
  /** Six direct children ordered as front, back, right, left, top, and bottom. */
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  cubeClassName?: string;
  faceClassName?: string;
};

const faceTransforms = [
  "[transform:translateZ(var(--cube-depth))]",
  "[transform:rotateY(180deg)_translateZ(var(--cube-depth))]",
  "[transform:translateX(var(--cube-depth))_rotateY(90deg)]",
  "[transform:translateX(calc(-1*var(--cube-depth)))_rotateY(-90deg)]",
  "[transform:translateY(calc(-1*var(--cube-depth)))_rotateX(90deg)]",
  "[transform:translateY(var(--cube-depth))_rotateX(-90deg)]",
] as const;

const faceNames = ["Front", "Back", "Right", "Left", "Top", "Bottom"] as const;

export default function Threed({
  children,
  ariaLabel = "Rotating 3D cube",
  className = "",
  cubeClassName = "",
  faceClassName = "",
}: ThreedProps) {
  const faces = Children.toArray(children);

  if (faces.length !== faceTransforms.length) {
    throw new Error(
      `Threed requires exactly six direct children; received ${faces.length}.`
    );
  }

  return (
    <div
      className={`relative z-10 mx-auto flex h-[calc(var(--cube-size)*1.45)] w-full max-w-[calc(var(--cube-size)*1.45)] items-center justify-center [--cube-size:clamp(190px,58vw,220px)] perspective-[1000px] sm:mx-10 sm:[--cube-size:clamp(190px,35vw,260px)] ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <div
        className={`relative size-[var(--cube-size)] [--cube-depth:calc(var(--cube-size)/2)] animate-cube-horizontal transform-3d hover:[animation-play-state:paused] ${cubeClassName}`.trim()}
      >
        {faces.map((content, index) => (
          <div
            key={faceNames[index]}
            className={`absolute flex size-[var(--cube-size)] items-center justify-center overflow-hidden rounded-[10px] border border-white/[0.66] bg-transparent font-mono text-[11px] font-medium shadow-[0_18px_50px_rgba(0,0,0,0.28)] backface-hidden transform-3d after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_46%)] after:content-[''] ${faceTransforms[index]} ${faceClassName}`.trim()}
            aria-label={`${faceNames[index]} face`}
          >
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}

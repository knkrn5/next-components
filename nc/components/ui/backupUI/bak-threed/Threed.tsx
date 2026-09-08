import NormalMarquee from "@/components/marqueeComps/NormalMarquee";
import "./threed.css";
const CUBE3 = [
  {
    className: "front",
    label: "Front Face",
    src: ["/gall/1.webp", "/gall/2.webp", "/gall/3.webp", "/gall/4.webp"],
  },
  {
    className: "back",
    label: "Back Face",
    src: ["/gall/4.webp", "/gall/5.webp", "/gall/6.webp", "/gall/7.webp"],
  },
  {
    className: "right",
    label: "Right Face",
    src: ["/gall/7.webp", "/gall/8.webp", "/gall/9.webp", "/gall/10.webp"],
  },
  {
    className: "left",
    label: "Left Face",
    src: ["/gall/10.webp", "/gall/11.webp", "/gall/12.webp", "/gall/13.webp"],
  },
  {
    className: "top",
    label: "Top Face",
    src: ["/gall/13.webp", "/gall/14.webp", "/gall/1.webp", "/gall/2.webp"],
  },
  {
    className: "bottom",
    label: "Bottom Face",
    src: ["/gall/2.webp", "/gall/3.webp", "/gall/4.webp", "/gall/5.webp"],
  },
];

export default function Cube3D() {
  return (
    <div className="cube-gallery relative flex min-h-[360px] w-full items-center justify-center overflow-hidden">
      <div className="cube-gallery__backdrop" aria-hidden="true" />
      <div className="cube-gallery__glow" aria-hidden="true" />

      <div className="scene relative z-10" aria-label="Rotating gallery preview">
        <div className="cube">
          {CUBE3.map(({ className, label, src }) => (
            <div key={className} className={`side ${className}`} aria-label={label}>
              <NormalMarquee
                images={src}
                speed={3}
                direction="normal"
                hoverPlayState="running"
                twWrapperStyling="h-full w-full"
                twInnerDivStyling="h-full w-full"
                twInnerImgStyling="object-cover"
                priority={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

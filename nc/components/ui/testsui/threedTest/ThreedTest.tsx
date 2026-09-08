import NormalMarquee from "@/components/marqueeComps/NormalMarquee";
import threedStyle from "./threedTest.module.css";
import commonStyles from "@/styles/CommonStyles.module.css";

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

export default function ThreedTest() {
  return (
    <div
      className={`relative border-2 border-cyan-400 flex flex-col md:flex-row items-center justify-center gap-20 p-8 w-full h-200 mx-auto overflow-hidden`}
    >
      {/* Background image layer */}
      <div
        className="absolute inset-0 bg-[url('/gall/1.webp')] bg-cover bg-center "
        aria-hidden
      />

      {/* Glass layer */}
      <div className="absolute inset-0 backdrop-blur bg-white/10" aria-hidden />

      {/* Actual content, needs relative + z-index to sit above the blur layers */}
      <div
        className={`relative z-10 ${threedStyle.scene} border-2 border-red-500`}
      >
        <div className={`${threedStyle.cube} border-2 border-amber-400`}>
          {CUBE3.map(({ className, label, src }) => (
            <div
              key={className}
              className={`${threedStyle.side} ${threedStyle[className]}`}
            >
              <NormalMarquee
                images={src}
                speed={10}
                direction="normal"
                hoverPlayState="running"
                twWrapperStyling="self-start"
                twInnerDivStyling="size-50"
                priority={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

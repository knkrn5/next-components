import "./glow.css";

export function GlowBox() {
    return (
        <div className="my-5">
            {/*  <style>{`
        .glow-box {
          border: 2px solid #2d89ef;
          animation: glow 2s ease-in-out infinite;
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px #2d89ef; }
          50% { box-shadow: 0 0 20px #2d89ef; }
        }
      `}</style> */}
            <div className={` glowBoxIn glowOuter my-5 `}>Content</div>

            <div className={` glowBoxIn my-5`}>Content</div>



            <span className="mb-2 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                Text
            </span>

        </div>
    );
}
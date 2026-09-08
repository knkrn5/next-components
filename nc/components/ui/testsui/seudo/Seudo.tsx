import "./seudo.css";
import commonStyles from "@/styles/CommonStyles.module.css";

export default function Seudo() {
  return (
    <div className=" relative my-6 text-2xl w-full items-center justify-center flex flex-col gap-4">
      <div
        className={` ${commonStyles.pseudoBorderEffect} my-6 text-2xl`}
        style={
          {
            borderStyle: "groove",
            borderWidth: "10px",
            borderColor: "red green blue yellow",
            "--before-border": "10px ridge",
            "--before-inset": "-20px",
            "--before-border-colors": "red green blue yellow",
            "--after-border": "10px ridge",
            "--after-inset": "-30px",
            "--after-border-colors": "red green blue yellow",
          } as React.CSSProperties
        }
      >
        <div className="relative size-50 p-4">seudo</div>
      </div>

      {/* using pseudo bg test */}
      <div>On hover bg slide</div>
    </div>
  );
}

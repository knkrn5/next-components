import { House, Menu, StepBack } from "lucide-react";

type PhoneMockupProps = Readonly<{
  children: React.ReactNode;
  twWrapperStyling?: string;
  twContentStyling?: string;
}>;

export default function PhoneMockup({
  children,
  twWrapperStyling = "",
  twContentStyling = "",
}: PhoneMockupProps) {
  return (
    <div className={`flex flex-col items-center gap-8 ${twWrapperStyling}`}>
      {/* full phone */}
      <div className="relative  min-h-60 px-1 pt-2 flex flex-col justify-between items-center rounded-3xl bg-secondary border border-primary-inverted shadow-lg shadow-black">
        {/* sensor and camera wrapper */}
        <div className="w-full flex items-center justify-center gap-2 mb-1">
          {/* sensor line */}
          <div className="w-14 h-1 bg-secondary-inverted rounded-2xl" />
          {/* camera dot */}
          <div className="size-2 rounded-full bg-secondary-inverted" />
        </div>

        {/* phone content wrapper */}
        <div className={`w-full flex-1 overflow-hidden ${twContentStyling}`}>
          {children}
        </div>

        {/* power button */}
        <div className="absolute top-25 -right-1 w-1 h-14 border border-secondary bg-secondary-inverted rounded-lg" />
        {/* vol up button */}
        <div className="absolute top-22 -left-1 w-1 h-10 border border-secondary bg-secondary-inverted rounded-lg" />
        {/* vol down button */}
        <div className="absolute top-35 -left-1 w-1 h-10 border border-secondary bg-secondary-inverted rounded-lg" />

        {/* phone bottom */}
        <div className="shrink-0  w-full px-2 py-1 flex items-center justify-between">
          <Menu size={16} />
          <House size={16} />
          <StepBack size={16} />
        </div>
      </div>
    </div>
  );
}

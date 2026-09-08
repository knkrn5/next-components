"use client";

import { useEffect, useState } from "react";
import { SquareChevronLeft, SquareChevronRight } from "lucide-react";

export default function TestLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsOpenMenu(false);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`grid sm:grid-cols-[auto_1fr] h-dvh`}>
      {/* Left Column/Sidebar */}
      <div
        className={`bg-amber-700 h-full fixed top-0 left-0 sm:static sm:translate-x-0 transition-normal duration-500 
      ${isOpenMenu ? "w-60" : "-translate-x-full sm:w-10"}
   `}
      >
        <button
          className="absolute top-0 left-full z-20 mt-1 p-0.5 w-fit rounded-r-lg bg-red-500 text-white cursor-pointer sm:static sm:rounded-lg"
          onClick={() => setIsOpenMenu(!isOpenMenu)}
        >
          {isOpenMenu ? (
            <SquareChevronLeft size={32} />
          ) : (
            <SquareChevronRight size={32} />
          )}
        </button>

        <p className="mt-15">sidebar {isOpenMenu ? "Open" : "Closed"}</p>
      </div>

      {/* Main content area with header, content, and footer */}
      <div className="grid grid-rows-[auto_minmax(0,1fr)_auto]">
        {/* Header */}
        <div className=" bg-blue-500 text-white">Header</div>
        {/* Main Content */}
        <div className=" bg-yellow-500">{children}</div>

        {/* Footer */}
        <div className="bg-green-500 text-white ">Footer</div>
      </div>
    </div>
  );
}

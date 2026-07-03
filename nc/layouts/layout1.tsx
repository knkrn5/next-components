"use client";

import { SquareChevronRight } from "lucide-react";
import { useEffect, useState } from "react";


function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsOpenMenu(false);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`grid ${
        isOpenMenu ? "sm:grid-cols-[250px_1fr]" : "sm:grid-cols-[50px_1fr]"
      } h-dvh overflow-hidden transition-all duration-500`}
    >
      {/* Left Column */}
      <div
        className={`bg-amber-700 w-[80%] h-dvh fixed top-0 left-0 z-10 sm:relative sm:w-full sm:translate-x-0
            ${
              isOpenMenu
                ? "translate-x-0 duration-500"
                : "-translate-x-full duration-500"
            } 
         `}
      >
        {/* menu bar */}
        <button
          className="absolute top-0 left-full z-20 mt-1 p-0.5 w-fit rounded-r-lg bg-red-500 text-white cursor-pointer sm:left-auto sm:right-0 sm:rounded-lg"
          onClick={() => setIsOpenMenu(!isOpenMenu)}
        >
          {isOpenMenu ? <SquareChevronRight size={32} /> : <SquareChevronRight size={32} />}
        </button>
        <p className=" mt-15">sidebar</p>
      </div>

      {/* Main content area with header, content, and footer */}
      <div className="grid h-dvh min-h-0 grid-rows-[auto_minmax(0,1fr)_auto]">
        <div className=" bg-blue-500 text-white">Header</div>
        {/* Main Content */}
        <div className="min-h-0 overflow-y-auto bg-yellow-500">{children}</div>

        {/* Footer */}
        <div className="bg-green-500 text-white ">Footer</div>
      </div>
    </div>
  );
}

export default AdminLayout;

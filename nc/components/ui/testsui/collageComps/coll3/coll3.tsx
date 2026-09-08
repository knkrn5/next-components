import React from "react";
import "./coll3.css";

export default function Coll3() {
  return (
    <div className="border-2 border-green-500 parent flex flex-wrap w-full relative ">
      {new Array(10).fill(undefined).map((_, i) => {
        return (
          <div
            key={i}
            className={` ${`c${i}`} img size-50 border-2 border-yellow-500 bg-green-500`}
          >
            test
          </div>
        );
      })}
    </div>
  );
}

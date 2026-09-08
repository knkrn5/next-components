import React from "react";
import "./transfromTest.css";

export default function TransfromTest() {
  return (
    <div className="w-full h-100 border-2 border-amber-400 flex items-center justify-center">
      <div className={` border-2 border-amber-400 tfp`}>
        <div className={`t tf1`}></div>
        <div className={`t tf2`}></div>
        <div className={`t tf3`}></div>
        <div className={`t tf4`}></div>
      </div>
    </div>
  );
}

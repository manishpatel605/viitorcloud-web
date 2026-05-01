import React from "react";

export default function PageLoader() {
  return (
    <div className=" flex items-center justify-center w-screen h-screen bg-[darkslateblue] opacity-90">
      <div className="m-auto relative w-[100px] h-[100px] rounded-full bg-gradient-to-b from-[#4280f1] via-[rgb(94,245,245)] to-[rgb(112,235,188)] animate-[spin_0.7s_linear_infinite]">
        <span className="absolute w-full h-full rounded-full bg-gradient-to-b from-[#4280f1] via-[rgb(94,245,245)] to-[rgb(112,235,188)]"></span>
        <div className="absolute top-[10px] left-[10px] right-[10px] bottom-[10px] bg-[darkslateblue] rounded-full"></div>
      </div>
    </div>
  );
}

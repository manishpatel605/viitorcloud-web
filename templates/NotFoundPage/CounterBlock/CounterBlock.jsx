"use client";
import { Typography } from "@/packages/core";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

function CounterBlock() {
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => {
        if (prevSeconds === 0) {
          window.location.href = "/";
          return 0;
        }
        return prevSeconds - 1
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container w-full">
      <div className="text-center">
        <Typography className="text-center text-white" size={64}>
          404! You seem lost
        </Typography>
        <Typography className="text-center text-white" size={18}>
          Redirecting you in {seconds} seconds
        </Typography>
      </div>
    </div>
  );
}

export default CounterBlock;

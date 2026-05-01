"use client";
import { useEffect, useState } from "react";

function CounterAnimation({
  counterValue,
  sign = "",
  isVisible,
  iconPosition,
}) {
  const [counter, setCounter] = useState(0);
  const targetValue = counterValue;
  const duration = 40000; // Duration of animation in milliseconds
  const fps = 30; // Frames per second

  useEffect(() => {
    if (!isVisible) return;
    let frame = 0;
    const interval = setInterval(() => {
      const progress = (frame / (duration / 1000)) * fps;
      const newValue = Math.round((progress * targetValue) / fps);

      if (newValue <= targetValue) {
        setCounter(newValue);
        frame++;
      } else {
        setCounter(targetValue);
        clearInterval(interval);
      }
    }, 1000 / fps);
  }, [isVisible, targetValue]);

  return (
    <span>
      {iconPosition === "end" ? `${counter}${sign}` : `${sign}${counter}`}
    </span>
  );
}

export default CounterAnimation;

"use client";
import { useEffect, useState } from "react";

export default function useIsScrolled({ threshold }) {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    setIsScrolled(window.scrollY >= threshold);

    const handleScroll = () => {
      if (window.scrollY >= threshold) {
        setIsScrolled(true);
      } else if (window.scrollY < threshold) {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return { isScrolled };
}

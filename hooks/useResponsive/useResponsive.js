"use client";
import { useEffect, useState } from "react";
export default function useResponsive() {
  const [windowSize, setWindowSize] = useState({ width: 1920 });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window?.innerWidth,
      });
    };
    handleResize();
    window?.addEventListener("resize", handleResize);
    return () => {
      window?.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowSize.width < 768; // Define your mobile breakpoint
  const isTablet = windowSize.width >= 768 && windowSize.width < 1228; // Define your tablet breakpoint
  return {
    isMobile,
    isTablet,
    isDesktop: !isMobile && !isTablet,
  };
}

"use client";

import { useResponsive } from "@/hooks";
import React from "react";

export default function ResponsiveContentRenderer({
  showInMobile = false,
  showInDesktop = false,
  showInTablet = false,
  children,
}) {
  const { isMobile, isDesktop, isTablet } = useResponsive();

  return (
    <>
      {showInMobile && isMobile && children}
      {showInDesktop && isDesktop && children}
      {showInTablet && isTablet && children}
    </>
  );
}

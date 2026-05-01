"use client";
import { useEffect, useRef, useState } from "react";
function useGetMaxHeight() {
  const headingRefs = useRef([]);
  const [maxHeight, setMaxHeight] = useState(null);

  useEffect(() => {
    const allHeadings = headingRefs.current;
    let maxHeight;
    allHeadings.forEach((heading, index) => {
      if (!index) {
        maxHeight = heading.clientHeight;
      } else if (heading.clientHeight > maxHeight) {
        maxHeight = heading.clientHeight;
      }
    });
    setMaxHeight(maxHeight);
  }, [headingRefs]);

  return { maxHeight, headingRefs };
}

export default useGetMaxHeight;

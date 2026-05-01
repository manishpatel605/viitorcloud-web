"use client";

import { useEffect, useRef, useState } from "react";

const TOP_OFFSET = 550;

const useGetCurrentBlock = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    function updateActiveLink() {
      const sectionHeight = document.querySelectorAll(".playbook").scrollHeight;
      const scrollPosition = window.scrollY + window.innerHeight;
      const headersAnchors = document.querySelectorAll(".inner-playbook");

      if (scrollPosition >= 0 && sectionHeight - scrollPosition <= 0) {
        setCurrentIndex(headersAnchors.length - 1);
        return;
      }

      let index = -1;
      while (index < headersAnchors.length - 1) {
        const headerAnchor = headersAnchors[index + 1];
        const { top } = headerAnchor.getBoundingClientRect();

        if (top >= TOP_OFFSET) {
          break;
        }
        index += 1;
      }

      setCurrentIndex(Math.max(index, 0));
    }

    function throttledUpdateActiveLink() {
      if (timeoutRef.current === null) {
        timeoutRef.current = window.setTimeout(() => {
          timeoutRef.current = null;
          updateActiveLink();
        }, 100);
      }
    }

    document.addEventListener("scroll", throttledUpdateActiveLink);
    document.addEventListener("resize", throttledUpdateActiveLink);

    updateActiveLink();

    return () => {
      if (timeoutRef.current != null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      document.removeEventListener("scroll", throttledUpdateActiveLink);
      document.removeEventListener("resize", throttledUpdateActiveLink);
    };
  }, []);

  return {
    currentIndex,
  };
};

export default useGetCurrentBlock;

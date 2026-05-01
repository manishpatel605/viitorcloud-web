"use client";
import { useIsScrolled } from "@/hooks";
import { ExpandLess } from "@/icons";

function ScrollToTop() {
  const { isScrolled } = useIsScrolled({ threshold: 1000 });

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    isScrolled && (
      <button
        aria-label="scroll Top"
        onClick={handleClick}
        className={`transition03 
            fixed bottom-[82px] lg:bottom-24 right-5 md:right-8 h-10 w-10
            bg-grey-100
            flex items-center justify-center
            rounded
            z-[21]
          `}>
        <ExpandLess
          fill="var(--white)"
          height="30"
          width="30"
          className={`transition03 `}
        />
      </button>
    )
  );
}

export default ScrollToTop;

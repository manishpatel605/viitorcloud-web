import { useEffect, useState } from "react";

const useStickyScroll = (sectionID) => {
  const [isNavbarReached, setIsNavbarReached] = useState(false);

  useEffect(() => {
    const node = document.getElementById(sectionID); // DOM Ref
    const hasIOSupport = !!window.IntersectionObserver;

    if (!hasIOSupport || !node) return;

    const updateEntry = ([entry]) => {
      setIsNavbarReached(!entry.isIntersecting);
    };

    const observer = new IntersectionObserver(updateEntry, { threshold: 0.2 });

    observer.observe(node);

    return () => observer.disconnect();
  }, [sectionID]);

  return isNavbarReached;
};

export default useStickyScroll;

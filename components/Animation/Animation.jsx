"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function Animation(props) {
  const maxWidth = 991;
  useEffect(() => {
    AOS.init({
      once: true,
      offset: function () {
        if (window.innerWidth < maxWidth) {
          return 0;
        } else {
          return 50;
        }
      },
    });
  }, []);
  return <div {...props}>{props?.children}</div>;
}

export default Animation;

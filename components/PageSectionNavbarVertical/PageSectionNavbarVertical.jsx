"use client";
import { Typography } from "@/packages/core";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

function PageSectionNavbarVertical({
  data,
  typographyActiveClass = "text-crayola-900",
  fontSize = 18,
  typographyClassName = "text-black-900",
}) {
  const router = useRouter();
  const navbarRef = useRef(null);
  const itemsIds = data.map(({ path }) => path.replace("#", ""));
  const [activeTarget, setActiveTarget] = useState(null);
  const [offset, setOffset] = useState(160);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY + offset;
    const newActiveTarget = itemsIds?.find((target) => {
      const element = document.getElementById(target);
      if (element) {
        const { offsetTop, offsetHeight } = element;
        return scrollY >= offsetTop && scrollY < offsetTop + offsetHeight;
      }
      return false;
    });
    if (newActiveTarget) {
      setActiveTarget(newActiveTarget);
    }
  }, [itemsIds, offset]);

  useLayoutEffect(() => {
    const headerHeight = document.getElementById("mainHeader");
    setOffset(headerHeight?.offsetHeight + 30);
    const id = window?.location.hash?.replace("#", "");
    if (id) {
      const targetElement = document.querySelector(`li[id='#${id}']`);
      if (targetElement) {
        targetElement.click();
      }
    } else {
      setActiveTarget(itemsIds[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll, itemsIds, offset]);

  const handleClick = (item) => {
    const targetElement = document.getElementById(item.replace("#", ""));
    if (targetElement) {
      targetElement.style.scrollMarginTop = offset + "px";
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
      router.push(item, { scroll: false });
      setTimeout(() => {
        targetElement.style.scrollMarginTop = "";
      }, 1000);
    }
  };

  return (
    <div
      className={`bg-white sticky xl:top-[136px] top-[96px]`}
      ref={navbarRef}
      data-header>
      <div>
        <div className="container">
          <div className="overflow-auto">
            <ol className="list-decimal">
              {data.map((item, index) => (
                <li
                  key={index}
                  id={item.path}
                  className="ml-8"
                  onClick={() => handleClick(item.path)}>
                  <div className={`mr-5 p-3 cursor-pointer min-w-fit`}>
                    <Typography
                      className={` ${
                        "#" + activeTarget === item.path
                          ? typographyActiveClass
                          : typographyClassName
                      }`}
                      size={fontSize}>
                      {item.listTitle}
                    </Typography>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageSectionNavbarVertical;

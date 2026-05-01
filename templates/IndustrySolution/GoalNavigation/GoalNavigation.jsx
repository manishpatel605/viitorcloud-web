"use client";
import { Typography } from "@/packages/core";
import { useRouter } from "next/navigation";
import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const GoalNavigation = forwardRef((props, ref) => {
  const element = ref.current;
  const { data, fontSize } = props;
  const router = useRouter();
  const navbarRef = useRef(null);
  const itemsIds = data.map(({ path }) => path.replace("#", ""));
  const [activeTarget, setActiveTarget] = useState(null);
  const [offset, setOffset] = useState(160);

  const handleScroll = useCallback(
    (element) => {
      const scrollY = ref.current?.scrollTop + offset;
      const newActiveTarget = itemsIds?.find((target) => {
        const element = document.getElementById(target);
        if (element) {
          const { top, height } = element?.getBoundingClientRect();
          return scrollY >= top && scrollY < top + height;
        }
        return false;
      });
      if (newActiveTarget) {
        setActiveTarget(newActiveTarget);
      }
    },
    [itemsIds, offset]
  );

  useLayoutEffect(() => {
    setActiveTarget(itemsIds[0]);
  }, []);

  useEffect(() => {
    element?.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      element?.removeEventListener("scroll", handleScroll);
    };
  }, [element, handleScroll, itemsIds, offset]);

  const handleClick = (item) => {
    const targetElement = document.getElementById(item.replace("#", ""));
    if (targetElement) {
      const divOffSet = element?.offsetTop;
      const eleOffSet = targetElement?.offsetTop;
      const y = eleOffSet - divOffSet;
      element?.scrollTo({
        top: y,
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      className={`sticky xl:top-[136px] top-[96px]`}
      ref={navbarRef}
      data-header>
      <div>
        <div className="overflow-auto">
          <ul className="list-decimal flex md:block">
            {data.map((item, index) => (
              <li
                key={index}
                id={item.path}
                className="list-none pl-5 mb-10 relative"
                onClick={() => handleClick(item.path)}>
                <div
                  className={`absolute md:top-0 md:h-full md:w-1 h-1 w-full -bottom-1 left-0 contents-[' ']  ${
                    "#" + activeTarget === item.path
                      ? "bg-crayola-900"
                      : "bg-grey-100"
                  }`}
                />
                <div className={`mr-5 cursor-pointer min-w-fit`}>
                  <Typography
                    className={` mb-[10px] hidden md:block ${
                      "#" + activeTarget === item.path
                        ? "text-crayola-900"
                        : "text-black-600"
                    }`}
                    size={20}>
                    0{index + 1}
                  </Typography>
                  <Typography
                    className={` ${
                      "#" + activeTarget === item.path
                        ? "text-black-900"
                        : "text-black-600"
                    }`}
                    size={18}>
                    {item.listTitle}
                  </Typography>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

GoalNavigation.displayName = "GoalNavigation";

export default GoalNavigation;

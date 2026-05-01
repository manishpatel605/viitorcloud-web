"use client";

import { useGetCurrentSection, useStickyScroll } from "@/hooks";
import { ArrowLeft, CrossRightArrow } from "@/icons";
import { Typography } from "@/packages/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ContactModal from "../FooterText/ContactModal";
import { useVisible } from "@/context/VisibleContext";

const isMenuOpen = false;

function PageSectionNavbar({ data, children, showBackButton = true }) {
  const navbarRef = useRef(null);
  const isNavbarReached = useStickyScroll("main-banner");
  const { currentIndex } = useGetCurrentSection();
  const navbarHeight = navbarRef.current?.offsetHeight;
  const navWrapper = useRef(null);
  const {visible} = useVisible();

  const pathname = usePathname();
  const pathNames = pathname.split("/").filter((path) => path);

  useEffect(() => {
    if (!navbarRef?.current || !navbarHeight) return;

    function onResize() {
      const sections = document.querySelectorAll("section[id]");
      const mainHeaderHeight =
        document.getElementById("mainHeader")?.offsetHeight;
      const totalHeight = mainHeaderHeight + navbarHeight;
      sections.forEach((section) => {
        section.style.scrollMarginTop = `${totalHeight}px`;
      });
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [navbarHeight]);

  const { button = "contact us", sectionHeader, popupTitle } = data ?? {};

  const selectedIndex = Math.min(currentIndex, sectionHeader.length - 1);

  useEffect(() => {
    const handler = setTimeout(() => {
      const navWrapperNode = navWrapper?.current;
      if (!navWrapperNode) return;
      const allChildrenNode = navWrapperNode.childNodes;
      const selectedSection = Array.from(allChildrenNode)[selectedIndex];
      const canPerFromScrollLeft =
        navWrapperNode.scrollWidth > window.innerWidth;
      if (!selectedSection || !canPerFromScrollLeft) return;
      const differenceFromStart = selectedSection.offsetLeft;
      navWrapperNode.scrollLeft = differenceFromStart - 5;
    }, 200);

    return () => {
      clearTimeout(handler);
    };
  }, [selectedIndex]);
  const [showModal, setShowModal] = useState(false);
  return (
    <div
      className={`${
        isNavbarReached
          ? `${
              showModal ? "z-[111]" : " z-[11]"
            }  sticky ${visible ? "top-[51px] md:top-[67px] xl:top-[130px]" : "top-[51px] md:top-[67px] xl:top-[81px]"} `
          : ""
      } 
      
      bg-white`}
      ref={navbarRef}
      data-header>
      <div className="bg-black-900">
        <div className="container">
          <div className="flex">
            {showBackButton &&
              pathNames.map((path, index) =>
                index != pathNames.length - 1 ? (
                  <Link href={`/${path}`} key={index} className="flex">
                    <div
                      className={`relative text-white mr-5 py-4 md:py-3 px-3 cursor-pointer visited:bg-indigo-900 min-w-fit md:inline-flex hidden items-center`}>
                      <ArrowLeft />
                    </div>
                  </Link>
                ) : null
              )}
            <div
              className="flex items-center overflow-auto no-scrollbar"
              ref={navWrapper}>
              {sectionHeader?.map((item, index) => (
                <Link
                  legacyBehavior
                  href={`${item.path}`}
                  passHref
                  key={item.path}>
                  <div
                    className={`relative mr-5 py-3 md:py-3 px-3 cursor-pointer ${
                      selectedIndex === index ? "linkWrapper" : ""
                    }  visited:bg-indigo-900 min-w-fit`}>
                    <Typography
                      className={` capitalize ${
                        selectedIndex === index ? "text-white" : "text-grey-500"
                      } `}
                      size={16}>
                      {item.label}
                    </Typography>
                    {selectedIndex === index ? (
                      <div className="absolute bottom-[2px]  lg:bottom-[-5px] left-0 h-[3px] w-full content-[''] bg-crayola-900" />
                    ) : null}
                  </div>
                </Link>
              ))}
            </div>
            {button?.link && (
              <ContactModal
                showModal={showModal}
                title={popupTitle}
                setShowModal={setShowModal}
                button={button?.text}
                intent="primaryFill"
                iconClass="!ml-1"
                size="normal"
                buttonWrapperClass="ml-auto my-3 hidden lg:block"
                endIcon={<CrossRightArrow className="w-5" />}
                className=""
              />
            )}
          </div>
        </div>
      </div>
      {isMenuOpen && children}
    </div>
  );
}

export default PageSectionNavbar;

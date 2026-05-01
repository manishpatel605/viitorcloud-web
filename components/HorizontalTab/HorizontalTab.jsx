"use client";
import { Typography } from "@/packages/core";
import { Children, useRef, useState } from "react";

function HorizontalTab({
  tabs,
  buttonClassName,
  activeButton,
  children,
  buttonWrapperClass,
  tabPanelWrapperClass,
  initialActiveTab = 0,
  tabsWrapperClass,
}) {
  const [activeTab, setActiveTab] = useState(() => initialActiveTab);
  const tabsRef = useRef([]);
  const selectedIndex = Math.min(activeTab, tabs.length - 1);

  return (
    <>
      <div
        className={` ${tabsWrapperClass}`}>
        <div className={`flex mx-auto overflow-scroll text-center horizontal-tab pb-0 w-full ${buttonWrapperClass}`}>
          {tabs.map(({ tabTitle }, index) => (
            <button
              key={index}
              ref={(el) => (tabsRef.current[index] = el)}
              className={` ${buttonClassName} ${
                selectedIndex === index ? "linkWrapper" : ""
              }  ${activeTab === index ? `${activeButton}` : " "}`}
              onClick={() => {
                setActiveTab(index);
                const selectedSection = tabsRef.current[index];
                if (!selectedSection) return;
                selectedSection.scrollIntoView({
                  behavior: "smooth",
                  block: "nearest",
                  inline: "center",
                });
              }}>
              <Typography size={16} as="h3">
                {tabTitle}
              </Typography>
            </button>
          ))}
        </div>
      </div>
      <div className={`${tabPanelWrapperClass}`}>
        {Children?.toArray(children)?.[activeTab]}
      </div>
    </>
  );
}

export default HorizontalTab;

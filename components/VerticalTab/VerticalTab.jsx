"use client";
import findIcons from "@/utils/icons";
import { Children, useState } from "react";

function VerticalTab({
  tabs,
  buttonClassName,
  activeButton,
  children,
  buttonWrapperClass,
  gridWrapperClass,
  spanClass,
  spanIndex = false,
  tabPanelWrapperClass,
}) {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className={`${gridWrapperClass}`}>
      <div className={`${buttonWrapperClass}`}>
        {tabs.map((tab, index) => {
          const svgIcon = findIcons(
            tab?.icon,
            activeTab === index ? "active" : "notactive"
          );
          return (
            <button
              key={index}
              className={` ${buttonClassName} ${
                activeTab === index ? `${activeButton}` : ""
              }`}
              onClick={() => setActiveTab(index)}
            >
              {spanIndex && (
                <span className={`${spanClass}`}>0{index + 1}</span>
              )}
              {tab?.icon && <span className="mr-3">{svgIcon}</span>}
              <h3 className=" text-balance text-body6 max-w-[80%]">
                {tab?.title}
              </h3>
            </button>
          );
        })}
      </div>
      <div className={`${tabPanelWrapperClass}`}>
        {Children?.toArray(children)?.[activeTab]}
        {/* {Children.map(
            children,
            (child, index) => activeTab === index && cloneElement(child, index)
          )} */}
      </div>
    </div>
  );
}

export default VerticalTab;

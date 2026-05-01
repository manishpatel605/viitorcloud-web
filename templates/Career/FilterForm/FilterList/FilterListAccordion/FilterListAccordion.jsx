"use client";
import CheckBox from "@/components/CheckBox";
import ExpandIcon from "@/icons/ExpandIcon";
import { Button, Typography } from "@/packages/core";
import { useState } from "react";

function FilterListAccordion({ filters, setFilters, item }) {
  const [showAll, setShowAll] = useState(false); //for view more and view less
  const [activeIndex, setActiveIndex] = useState(true);

  const itemsToShow = showAll ? item?.list?.length : 4; // show 4 items by default
  const showData = item?.list?.slice(0, itemsToShow); // data listing

  const viewMoreBtn = itemsToShow < item?.list?.length && !showAll; // show view more button

  const handleCheckboxChange = (filterName, filterValue) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: prev[filterName].includes(filterValue)
        ? prev[filterName].filter((x) => x !== filterValue)
        : [...prev[filterName], filterValue],
    }));
  };
  const handlePanelChange = () => {
    setActiveIndex(!activeIndex);
  };

  const handleViewMore = () => {
    setShowAll(true);
  };

  const handleViewLess = () => {
    setShowAll(false);
  };

  return (
    <div className="border-t border-black-700 md:py-8 py-5">
      <div
        onClick={handlePanelChange}
        className="flex items-center justify-between cursor-pointer">
        <Typography size={22} className="text-black-900">
          {item?.title}
        </Typography>
        <div
          className={`transition-all ease-linear duration-50 ${
            activeIndex ? "rotate-180" : "rotate-0"
          }`}>
          <ExpandIcon />{" "}
        </div>
      </div>
      <div className={`${activeIndex ? "block" : "hidden"}`}>
        <div className="mt-5">
          {showData?.map((checkBoxName, checkBoxIndex) => (
            <div className="flex items-center mb-3" key={checkBoxIndex}>
              <CheckBox
                checkBoxId={checkBoxName?.name}
                label={checkBoxName?.name}
                onChange={() =>
                  handleCheckboxChange(item?.title, checkBoxName?.name)
                }
                isChecked={filters[item?.title].includes(checkBoxName?.name)}
              />
              <label
                htmlFor={checkBoxName?.name}
                className="ml-3 text-body7 text-black-900 cursor-pointer">
                {checkBoxName?.name}
              </label>
            </div>
          ))}
          <div className="mt-6">
            {viewMoreBtn && (
              <Button
                label="View More"
                size="medium"
                className="!bg-transparent !text-indigo-900 !px-0 min-h-min"
                onClick={handleViewMore}
              />
            )}
            {showAll && (
              <Button
                label="View less"
                size="medium"
                className="!bg-transparent xl:px-0 min-h-min !text-white "
                onClick={handleViewLess}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterListAccordion;

"use client";
import CheckBox from "@/components/CheckBox";
import React, { useState } from "react";

function FilterLocation({ filters, setFilters, item }) {
  const [showAll, setShowAll] = useState(false); //for view more and view less

  const itemsToShow = showAll ? item?.list?.length : 4; // show 4 items by default
  const showData = item?.list?.slice(0, itemsToShow); // data listing

  const handleCheckboxChange = (filterName, filterValue) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: prev[filterName].includes(filterValue)
        ? prev[filterName].filter((x) => x !== filterValue)
        : [...prev[filterName], filterValue],
    }));
  };

  return (
    <div>
      {showData?.map((checkBoxName, checkBoxIndex) => (
        <div className="inline-flex items-center mb-3" key={checkBoxIndex}>
          <div className="hidden">
            <CheckBox
              checkBoxId={checkBoxName?.name}
              label={checkBoxName?.name}
              onChange={() =>
                handleCheckboxChange(item?.title, checkBoxName?.name)
              }
              isChecked={filters[item?.title].includes(checkBoxName?.name)}
            />
          </div>
          <label
            htmlFor={checkBoxName?.name}
            className={`mr-3 text-body8 text-grey-100 cursor-pointer px-3 py-2 border bg-black-800 border-black-600 rounded-[3px] location-wrap ${
              filters[item?.title].includes(checkBoxName?.name) &&
              `bg-verdigris-900`
            }`}>
            {checkBoxName?.name}
          </label>
        </div>
      ))}
    </div>
  );
}

export default FilterLocation;

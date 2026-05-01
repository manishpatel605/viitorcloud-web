"use client";
import { ArrowTriangle } from "@/icons";
import React, { useState } from "react";
import Select, { components } from "react-select";
import makeAnimated from "react-select/animated";
const animatedComponents = makeAnimated();

const MoreSelectedBadge = ({ items }) => {
  const style = {
    marginLeft: "auto",
    background: "#000000",
    borderRadius: "4px",
    fontSize: "11px",
    padding: "3px",
    order: 99,
  };

  const title = items.join(", ");
  const length = items.length;
  const label = `+ ${length}`;

  return (
    <div style={style} title={title}>
      {label}
    </div>
  );
};

const MultiValue = ({ index, getValue, ...props }) => {
  const maxToShow = 1;
  const overflow = getValue()
    .slice(maxToShow)
    .map((x) => x.label);

  if (index < maxToShow) return <components.MultiValue {...props} />;
  if (index === maxToShow) return <MoreSelectedBadge items={overflow} />;
  return null;
};
const DropdownIndicator = (props) => {
  return (
    components.DropdownIndicator && (
      <components.DropdownIndicator {...props}>
        <div className="mx-2">
          <ArrowTriangle className="text-black-800" />
        </div>
      </components.DropdownIndicator>
    )
  );
};

function MultiSelect(props) {
  const [values, setValues] = useState([]);

  const handleChange = (values) => {
    setValues(values);
  };

  const selectedVals = values.map((x) => x.value);
  const hiddenOptions = selectedVals.length > 3 ? selectedVals.slice(0, 3) : [];
  const customOptions = props?.options?.filter(
    (x) => !hiddenOptions.includes(x.value)
  );
  return (
    <Select
      closeMenuOnSelect={false}
      isMulti
      classNames={{
        input: () => "!pl-3",
        control: () =>
          "!rounded-md lg:!h-[42px] !h-[38px]  !bg-grey-100/40 !text-white !border !border-grey-100/40",
        menu: () => "!z-10",
        placeholder: () => "!xl:text-body7 !text-body8 !text-grey-50 !pl-3 ",
      }}
      styles={{
        control: (baseStyles, state) => ({
          ...baseStyles,
          borderColor: state.isFocused ? "black-900" : "grey-400",
          boxShadow: "none",
          zIndex: 2,
          maxWidth: "100%",
        }),

        multiValueRemove: (styles) => ({
          ...styles,
          color: "red",
        }),
        menuList: (base) => ({
          ...base,
          scrollbarWidth: "thin",
          scrollbarColor: "#888 #f1f1f1 ",
        }),
      }}
      onChange={handleChange}
      value={values}
      components={{ MultiValue, DropdownIndicator }}
      options={customOptions}
      {...props}
    />
  );
}

export default MultiSelect;

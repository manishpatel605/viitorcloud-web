"use client";
interface SelectOptionProps {
  value: string;
  active: boolean;
  updateValue: (value: string, e: React.FormEvent<HTMLElement>) => void;
  icon: React.ReactNode;
  optionWrapperClass?: string;
  optionActiveIcon?: React.ReactNode;
}

const SelectOption: React.FC<SelectOptionProps> = ({
  value = "",
  active = false,
  updateValue,
  icon,
  optionWrapperClass,
  optionActiveIcon,
}) => {
  const handleChange = (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
    updateValue(value, e);
  };

  return (
    <li
      className={`flex relative items-center cursor-default select-none ${optionWrapperClass}`}
      onClick={handleChange}
    >
      <span className="block ml-3 font-normal truncate">{value}</span>
      {active && optionActiveIcon && (
        <span className="flex absolute inset-y-0 right-0 items-center pr-4">
          {icon}
        </span>
      )}
    </li>
  );
};

export default SelectOption;

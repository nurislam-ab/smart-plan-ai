import React from 'react';

interface SelectProps {
  name: string;
  value: string;
  defaultValue?: string;
  placeholder?: string;
  options: any[];
  optionValueKey: string;
  optionLabelKey: string;
  label: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<SelectProps> = ({ name, value, defaultValue = "", options, optionValueKey, optionLabelKey, label, onChange }) => {
  return (
    <>
      <label className="block text-md font-semibold" htmlFor={name}>{label}</label>
      <select name={name} value={value} defaultValue={defaultValue} onChange={onChange}>
        <option value="">{defaultValue || `Select ${label}`}</option>
        {options.map((option) => (
          <option key={option[optionValueKey]} value={option[optionValueKey]}>
            {option[optionLabelKey]}
          </option>
        ))}
      </select>
    </>
  );
};

export default Select;
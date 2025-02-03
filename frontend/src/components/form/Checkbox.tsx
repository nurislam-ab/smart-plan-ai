import React from 'react';

interface CheckboxProps {
  name: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
  label: string;
  id?: string;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ name, label, onChange, checked, id, className }) => {
  return (
    <div className="flex justify-between items-center p-1">
      <label className="block basis-2/3" htmlFor={id}>{label}</label>
      <input
        type="checkbox"
        className={`block basis-1/3 ${className}`}
        name={name}
        onChange={onChange}
        checked={checked}
        id={id}
      />
    </div>
  );
};

export default Checkbox;
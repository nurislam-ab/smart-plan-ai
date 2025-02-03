import React from 'react';

interface NumberFiledProps {
  name: string;
  key?: string;
  label: string;
  value: number | undefined;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  id?: string;
  min?: number;
  max?: number;
}

const TextField: React.FC<NumberFiledProps> = ({ name, key, label, value, onChange, className, id, min, max }) => {
  return (
    <div className={`block ${className || ''}`}>
      <label className="block py-2 mb-1 text-md font-semibold" htmlFor={name}>{label}</label>
      <input
        key={key}
        type="number"
        name={name}
        value={value}
        id={id || name}
        className="border text-sm rounded-lg block w-full p-2.5"
        onChange={onChange}
        min={min || 0}
        max={max || 1000000000 }
      />
    </div>
  );
};

export default TextField;
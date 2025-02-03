import React from 'react';

interface TextFieldProps {
  name: string;
  label: string;
  value: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  id?: string;
}

const TextField: React.FC<TextFieldProps> = ({ name, value, label, onChange, className, id }) => {
  return (
    <div className={`block ${className || ''}`}>
      <label className="block py-2 mb-1 text-md font-semibold" htmlFor={name}>{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        id={id || name}
        className="border text-sm rounded-lg block w-full p-2.5"
        onChange={onChange}
      />
    </div>
  );
};

export default TextField;
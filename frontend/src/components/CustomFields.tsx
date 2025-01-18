import React from 'react';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface SelectFieldProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  options: { value: string; label: string }[];
}

interface DateFieldProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CustomSelect: React.FC<SelectFieldProps> = ({ name, value, onChange, options }) => (
  <Select
      name={name}
      value={options.find((opt) => opt.value === value)}
      onChange={(selected) =>
          onChange({ target: { name, value: selected ? selected.value : '' } } as any)
      }
      options={options}
  />
);

export const CustomDatePicker: React.FC<DateFieldProps> = ({ name, value, onChange }) => (
  <DatePicker
      selected={value ? new Date(value) : null}
      onChange={(date) =>
          onChange({ target: { name, value: date ? date.toISOString() : '' } } as any)
      }
  />
);

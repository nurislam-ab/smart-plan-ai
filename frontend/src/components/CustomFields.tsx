import React from 'react';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const CustomSelect = ({ name, value, onChange, options }) => (
    <Select
        name={name}
        value={options.find((opt) => opt.value === value)}
        onChange={(selected) => onChange({ target: { name, value: selected.value } })}
        options={options}
    />
);

export const CustomDatePicker = ({ name, value, onChange }) => (
    <DatePicker
        selected={value ? new Date(value) : null}
        onChange={(date) => onChange({ target: { name, value: date.toISOString() } })}
    />
);
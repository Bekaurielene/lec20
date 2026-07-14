import React from 'react';
import './PeopleInput.css';

interface PeopleInputProps {
  value: number;
  isError: boolean;
  onChange: (value: number) => void;
}

export const PeopleInput: React.FC<PeopleInputProps> = ({
  value,
  isError,
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    onChange(isNaN(val) ? 0 : val);
  };

  return (
    <div className={`people-input-group ${isError ? 'has-people-error' : ''}`}>
      <div className="people-label-row">
        <label className="people-label" htmlFor="people">Number of People</label>
        {isError && (
          <span className="people-error-text">Can't be zero</span>
        )}
      </div>
      <div className="people-field-wrapper">
        <span className="people-icon">
          <svg width="13" height="16" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.5 8c1.933 0 3.5-1.567 3.5-3.5S8.433 1 6.5 1 3 2.567 3 4.5 4.567 8 6.5 8zM12 14.5c0-2.485-2.462-4.5-5.5-4.5S1 12.015 1 14.5V16h11v-1.5z" fill="#9EBBBD" fillRule="nonzero"/>
          </svg>
        </span>
        <input
          id="people"
          type="number"
          placeholder="0"
          value={value}
          onChange={handleChange}
          className="people-input-element"
        />
      </div>
    </div>
  );
};
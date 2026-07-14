import React from 'react';
import './BillInput.css';

interface BillInputProps {
  value: number;
  onChange: (value: number) => void;
}

export const BillInput: React.FC<BillInputProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    onChange(isNaN(val) ? 0 : val);
  };

  return (
    <div className="bill-input-group">
      <label className="bill-label" htmlFor="bill">Bill</label>
      <div className="bill-field-wrapper">
        <span className="bill-icon">
          <svg width="11" height="17" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 16v-1.472C8.586 14.043 10 12.33 10 10.002h-2.5c0 1.03-.687 1.637-1.5 1.765V8.406c1.884-.36 3.5-1.12 3.5-3.328 0-1.89-1.282-3.153-3.5-3.486V0H5v1.594c-2.316.36-3.5 1.742-3.5 3.484h2.5c0-1.03.688-1.742 1.5-1.87v3.255c-1.884.36-3.5 1.134-3.5 3.333 0 2.05 1.347 3.328 3.5 3.655V17h1v-1zM5 3.5c.813.128 1 .734 1 1.18 0 .546-.35.856-1 .99V3.5zm1 7.644v2.016c-.813-.128-1-.832-1-1.277 0-.583.338-.934 1-1.082z" fill="#9EBBBD" fillRule="nonzero"/>
          </svg>
        </span>
        <input
          id="bill"
          type="number"
          placeholder="0"
          value={value}
          onChange={handleChange}
          className="bill-input-element"
        />
      </div>
    </div>
  );
};
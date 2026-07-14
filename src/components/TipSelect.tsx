
import './TipSelect.css';

interface TipSelectProps {
  selectedTip: number;
  customTip: string;
  onTipSelect: (percent: number) => void;
  onCustomTipChange: (value: string) => void;
}

export const TipSelect: React.FC<TipSelectProps> = ({
  selectedTip,
  customTip,
  onTipSelect,
  onCustomTipChange,
}) => {
  const tipOptions: number[] = [5, 10, 15, 25, 50];

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCustomTipChange(e.target.value);
  };

  return (
    <div className="tip-select-group">
      <label className="tip-select-label">Select Tip %</label>
      <div className="tips-grid-layout">
        {tipOptions.map((option) => (
          <button
            key={option}
            onClick={() => onTipSelect(option)}
            className={`tip-option-btn ${selectedTip === option && !customTip ? 'active-selected-tip' : ''}`}
          >
            {option}%
          </button>
        ))}
        <input
          type="number"
          placeholder="Custom"
          value={customTip}
          onChange={handleCustomChange}
          className="custom-tip-field"
        />
      </div>
    </div>
  );
};
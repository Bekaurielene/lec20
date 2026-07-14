
import type { CalculationResult } from '../types';
import './Results.css';

interface ResultsProps {
  results: CalculationResult;
  isResetDisabled: boolean;
  onReset: () => void;
}

export const Results: React.FC<ResultsProps> = ({
  results,
  isResetDisabled,
  onReset,
}) => {
  return (
    <div className="results-card-container">
      <div className="results-display-wrapper">
       
        <div className="result-data-row">
          <div>
            <h2 className="result-main-title">Tip Amount</h2>
            <p className="result-sub-label">/ person</p>
          </div>
          <span className="result-display-number">
            ${results.tipAmountPerPerson.toFixed(2)}
          </span>
        </div>

       
        <div className="result-data-row">
          <div>
            <h2 className="result-main-title">Total</h2>
            <p className="result-sub-label">/ person</p>
          </div>
          <span className="result-display-number">
            ${results.totalPerPerson.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        onClick={onReset}
        disabled={isResetDisabled}
        className={`results-reset-btn ${!isResetDisabled ? 'is-active-reset' : ''}`}
      >
        Reset
      </button>
    </div>
  );
};
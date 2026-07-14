import  { useState, useEffect } from 'react';
import type { CalculatorState, CalculationResult } from './types';
import { BillInput } from './components/BillInput';
import { TipSelect } from './components/TipSelect';
import { PeopleInput } from './components/PeopleInput';
import { Results } from './components/Results';
import './App.css'; 

export const App: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    bill: 0,
    tipPercent: 0,
    peopleCount: 0,
    customTip: '',
  });

  const [results, setResults] = useState<CalculationResult>({
    tipAmountPerPerson: 0,
    totalPerPerson: 0,
  });

  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    const { bill, tipPercent, peopleCount } = state;

    if (peopleCount === 0 && (bill > 0 || tipPercent > 0)) {
      setIsError(true);
    } else {
      setIsError(false);
    }

    if (bill > 0 && peopleCount > 0) {
      const totalTip = bill * (tipPercent / 100);
      const tipAmountPerPerson = totalTip / peopleCount;
      const totalPerPerson = (bill + totalTip) / peopleCount;

      setResults({
        tipAmountPerPerson,
        totalPerPerson,
      });
    } else {
      setResults({
        tipAmountPerPerson: 0,
        totalPerPerson: 0,
      });
    }
  }, [state]);

  const handleBillChange = (bill: number) => {
    setState((prev) => ({ ...prev, bill }));
  };

  const handleTipSelect = (tipPercent: number) => {
    setState((prev) => ({ ...prev, tipPercent, customTip: '' }));
  };

  const handleCustomTipChange = (customTip: string) => {
    const parsedTip = parseFloat(customTip);
    setState((prev) => ({
      ...prev,
      customTip,
      tipPercent: isNaN(parsedTip) ? 0 : parsedTip,
    }));
  };

  const handlePeopleChange = (peopleCount: number) => {
    setState((prev) => ({ ...prev, peopleCount }));
  };

  const handleReset = () => {
    setState({
      bill: 0,
      tipPercent: 0,
      peopleCount: 0,
      customTip: '',
    });
    setIsError(false);
  };

  const isResetDisabled =
    state.bill === 0 &&
    state.tipPercent === 0 &&
    state.peopleCount === 0 &&
    state.customTip === '';

  return (
    <div className="app-container">
      <h1 className="logo">
        SPLI<br />TTER
      </h1>

      <div className="calculator-card">
        <div className="inputs-container">
          <BillInput value={state.bill} onChange={handleBillChange} />
          
          <TipSelect
            selectedTip={state.tipPercent}
            customTip={state.customTip}
            onTipSelect={handleTipSelect}
            onCustomTipChange={handleCustomTipChange}
          />
          
          <PeopleInput
            value={state.peopleCount}
            isError={isError}
            onChange={handlePeopleChange}
          />
        </div>

        <Results
          results={results}
          isResetDisabled={isResetDisabled}
          onReset={handleReset}
        />
      </div>
    </div>
  );
};

export default App;
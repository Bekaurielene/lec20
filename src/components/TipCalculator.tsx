
import  { useState, useEffect } from 'react';
import type { CalculatorState, CalculationResult } from '../types';

export const TipCalculator: React.FC = () => {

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


  const tipOptions: number[] = [5, 10, 15, 25, 50];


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


  const handleBillChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const val = parseFloat(e.target.value);
    setState((prev) => ({ ...prev, bill: isNaN(val) ? 0 : val }));
  };

  const handleTipClick = (percent: number): void => {
    setState((prev) => ({
      ...prev,
      tipPercent: percent,
      customTip: '', 
    }));
  };

  const handleCustomTipChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const val = e.target.value;
    const numVal = parseFloat(val);
    setState((prev) => ({
      ...prev,
      customTip: val,
      tipPercent: isNaN(numVal) ? 0 : numVal,
    }));
  };

  const handlePeopleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const val = parseInt(e.target.value, 10);
    const checkedVal = isNaN(val) ? 0 : val;
    
    setState((prev) => ({ ...prev, peopleCount: checkedVal }));
  };

  const handleReset = (): void => {
    setState({
      bill: 0,
      tipPercent: 0,
      peopleCount: 0,
      customTip: '',
    });
    setIsError(false);
  };

  
  const isResetDisabled: boolean =
    state.bill === 0 &&
    state.tipPercent === 0 &&
    state.peopleCount === 0 &&
    state.customTip === '';

  return (
    <div className="min-h-screen bg-[#c5e4e7] flex flex-col items-center justify-center font-['Space_Mono'] p-4">
  
      <h1 className="text-[#00474b] tracking-[10px] text-2xl font-bold uppercase mb-10 text-center leading-relaxed">
        Spli<br />tter
      </h1>

   
      <div className="bg-white rounded-[25px] p-8 max-w-[920px] w-full grid grid-cols-1 md:grid-cols-2 gap-12 shadow-lg">
        
     
        <div className="flex flex-col gap-8">
          
         
          <div className="flex flex-col gap-2">
            <label className="text-[#5e7a7d] text-base font-bold" htmlFor="bill">Bill</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ebbbd] text-lg font-bold">$</span>
              <input
                id="bill"
                type="number"
                placeholder="0"
                value={state.bill || ''}
                onChange={handleBillChange}
                className="w-full bg-[#f3f9fa] border-2 border-transparent focus:border-[#26c2ae] rounded-md py-3 px-4 text-right text-2xl text-[#00474b] font-bold outline-none transition-all"
              />
            </div>
          </div>

          
          <div className="flex flex-col gap-3">
            <label className="text-[#5e7a7d] text-base font-bold">Select Tip %</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tipOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => handleTipClick(option)}
                  className={`py-3 text-2xl font-bold rounded-md transition-all ${
                    state.tipPercent === option && !state.customTip
                      ? 'bg-[#26c2ae] text-[#00474b]'
                      : 'bg-[#00474b] text-white hover:bg-[#9fe8df] hover:text-[#00474b]'
                  }`}
                >
                  {option}%
                </button>
              ))}
              <input
                type="number"
                placeholder="Custom"
                value={state.customTip}
                onChange={handleCustomTipChange}
                className="w-full bg-[#f3f9fa] border-2 border-transparent focus:border-[#26c2ae] rounded-md text-right md:text-center text-2xl text-[#00474b] font-bold outline-none transition-all placeholder-[#7f9c9f] px-3"
              />
            </div>
          </div>

         
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-[#5e7a7d] text-base font-bold" htmlFor="people">Number of People</label>
              {isError && (
                <span className="text-[#e17457] text-sm font-bold">Can't be zero</span>
              )}
            </div>
            <div className="relative">
           
              <svg className="absolute left-4 top-1/2 -translate-y-1/2" width="13" height="16" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.5 8c1.933 0 3.5-1.567 3.5-3.5S8.433 1 6.5 1 3 2.567 3 4.5 4.567 8 6.5 8zM12 14.5c0-2.485-2.462-4.5-5.5-4.5S1 12.015 1 14.5V16h11v-1.5z" fill="#9EBBBD" fill-rule="nonzero"/>
              </svg>
              <input
                id="people"
                type="number"
                placeholder="0"
                value={state.peopleCount || ''}
                onChange={handlePeopleChange}
                className={`w-full bg-[#f3f9fa] border-2 rounded-md py-3 px-4 text-right text-2xl text-[#00474b] font-bold outline-none transition-all ${
                  isError ? 'border-[#e17457] focus:border-[#e17457]' : 'border-transparent focus:border-[#26c2ae]'
                }`}
              />
            </div>
          </div>

        </div>

       
        <div className="bg-[#00474b] rounded-[15px] p-10 flex flex-col justify-between">
          <div className="flex flex-col gap-10">
            
         
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-white text-base font-bold">Tip Amount</h2>
                <p className="text-[#7f9c9f] text-xs font-bold">/ person</p>
              </div>
              <span className="text-[#26c2ae] text-4xl md:text-5xl font-bold">
                ${results.tipAmountPerPerson.toFixed(2)}
              </span>
            </div>

           
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-white text-base font-bold">Total</h2>
                <p className="text-[#7f9c9f] text-xs font-bold">/ person</p>
              </div>
              <span className="text-[#26c2ae] text-4xl md:text-5xl font-bold">
                ${results.totalPerPerson.toFixed(2)}
              </span>
            </div>

          </div>

        
          <button
            onClick={handleReset}
            disabled={isResetDisabled}
            className={`w-full py-3 text-xl font-bold uppercase rounded-md transition-all mt-8 ${
              isResetDisabled
                ? 'bg-[#0d686d] text-[#00474b] cursor-not-allowed'
                : 'bg-[#26c2ae] text-[#00474b] hover:bg-[#9fe8df] cursor-pointer'
            }`}
          >
            Reset
          </button>
        </div>

      </div>
    </div>
  );
};

export interface CalculatorState {
    bill: number;
    tipPercent: number;
    peopleCount: number;
    customTip: string;
  }
  
  export interface CalculationResult {
    tipAmountPerPerson: number;
    totalPerPerson: number;
  }
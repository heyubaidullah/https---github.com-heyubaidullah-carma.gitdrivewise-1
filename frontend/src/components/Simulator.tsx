import React, { useState } from 'react';
import Slider from './ui/Slider';
import { calculateFinancingOptions } from '../utils/api';

const Simulator: React.FC = () => {
    const [downPayment, setDownPayment] = useState<number>(0);
    const [interestRate, setInterestRate] = useState<number>(0);
    const [loanTerm, setLoanTerm] = useState<number>(36); // Default to 36 months
    const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);

    const handleCalculate = async () => {
        const result = await calculateFinancingOptions(downPayment, interestRate, loanTerm);
        setMonthlyPayment(result.monthlyPayment);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4">Finance Simulator</h2>
            <div className="mb-4">
                <label className="block mb-2">Down Payment ($)</label>
                <Slider value={downPayment} onChange={setDownPayment} min={0} max={50000} step={100} />
            </div>
            <div className="mb-4">
                <label className="block mb-2">Interest Rate (%)</label>
                <Slider value={interestRate} onChange={setInterestRate} min={0} max={20} step={0.1} />
            </div>
            <div className="mb-4">
                <label className="block mb-2">Loan Term (months)</label>
                <Slider value={loanTerm} onChange={setLoanTerm} min={12} max={72} step={1} />
            </div>
            <button 
                onClick={handleCalculate} 
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
            >
                Calculate
            </button>
            {monthlyPayment !== null && (
                <div className="mt-4">
                    <h3 className="text-lg font-semibold">Estimated Monthly Payment: ${monthlyPayment.toFixed(2)}</h3>
                </div>
            )}
        </div>
    );
};

export default Simulator;
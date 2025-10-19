/**
 * Finance Utilities
 * Pure functions for loan calculations and amortization
 */

/**
 * Calculate monthly payment using the standard loan amortization formula
 * Formula: M = P * [r(1 + r)^n] / [(1 + r)^n - 1]
 * 
 * @param principal - Loan amount (car price - down payment)
 * @param annualInterestRate - Annual interest rate (e.g., 5.5 for 5.5%)
 * @param loanTermYears - Loan term in years
 * @returns Monthly payment amount
 */
export function calculateMonthlyPayment(
  principal: number,
  annualInterestRate: number,
  loanTermYears: number
): number {
  // Handle edge cases
  if (principal <= 0 || loanTermYears <= 0) return 0;
  if (annualInterestRate === 0) return principal / (loanTermYears * 12);

  // Convert annual rate to monthly decimal
  const monthlyRate = annualInterestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  // Apply amortization formula
  const payment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  return isNaN(payment) || !isFinite(payment) ? 0 : payment;
}

/**
 * Calculate total cost of the loan
 * 
 * @param monthlyPayment - Monthly payment amount
 * @param loanTermMonths - Loan term in months
 * @returns Total amount paid over the life of the loan
 */
export function calculateTotalCost(monthlyPayment: number, loanTermMonths: number): number {
  return monthlyPayment * loanTermMonths;
}

/**
 * Calculate total interest paid
 * 
 * @param totalCost - Total amount paid over loan life
 * @param principal - Original loan amount
 * @returns Total interest paid
 */
export function calculateTotalInterest(totalCost: number, principal: number): number {
  return totalCost - principal;
}

/**
 * Calculate affordable car price based on income (30% rule)
 * Industry standard: monthly payment should not exceed 25-30% of monthly income
 * 
 * @param annualIncome - Annual gross income
 * @param loanTermMonths - Loan term in months (typically 60)
 * @param downPaymentPercent - Down payment as percentage (e.g., 10 for 10%)
 * @returns Maximum affordable car price
 */
export function calculateAffordableCarPrice(
  annualIncome: number,
  loanTermMonths: number = 60,
  downPaymentPercent: number = 10
): number {
  const monthlyIncome = annualIncome / 12;
  const maxMonthlyPayment = monthlyIncome * 0.30; // 30% rule
  
  // Estimate car price based on typical interest rate (5%)
  const estimatedRate = 5.0;
  const monthlyRate = estimatedRate / 100 / 12;
  
  // Reverse amortization formula to find principal
  const principal =
    (maxMonthlyPayment * (Math.pow(1 + monthlyRate, loanTermMonths) - 1)) /
    (monthlyRate * Math.pow(1 + monthlyRate, loanTermMonths));
  
  // Add down payment back to get total car price
  const totalPrice = principal / (1 - downPaymentPercent / 100);
  
  return Math.round(totalPrice);
}

/**
 * Determine interest rate based on credit score
 * Rates are approximate and vary by lender
 * 
 * @param creditScore - Credit score (300-850)
 * @returns Estimated annual interest rate
 */
export function getInterestRateByCreditScore(creditScore: number): number {
  if (creditScore >= 780) return 3.0; // Excellent
  if (creditScore >= 720) return 4.0; // Very Good
  if (creditScore >= 680) return 5.5; // Good
  if (creditScore >= 640) return 7.5; // Fair
  if (creditScore >= 600) return 10.0; // Poor
  return 14.0; // Very Poor
}

/**
 * Calculate lease payment (simplified)
 * Lease payment = (depreciation + finance charge) / lease term
 * 
 * @param msrp - Manufacturer's Suggested Retail Price
 * @param residualPercent - Residual value as percentage (typically 50-60%)
 * @param moneyFactor - Lease interest rate (APR / 2400)
 * @param leaseTermMonths - Lease term in months (typically 36)
 * @param downPayment - Capitalized cost reduction
 * @returns Monthly lease payment
 */
export function calculateLeasePayment(
  msrp: number,
  residualPercent: number = 55,
  moneyFactor: number = 0.00125,
  leaseTermMonths: number = 36,
  downPayment: number = 0
): number {
  const capitalizedCost = msrp - downPayment;
  const residualValue = msrp * (residualPercent / 100);
  
  // Depreciation fee
  const depreciationFee = (capitalizedCost - residualValue) / leaseTermMonths;
  
  // Finance charge
  const financeCharge = (capitalizedCost + residualValue) * moneyFactor;
  
  return depreciationFee + financeCharge;
}

/**
 * Compare financing vs leasing
 * 
 * @param carPrice - Total car price
 * @param downPayment - Down payment amount
 * @param creditScore - Credit score for rate calculation
 * @param financeTermMonths - Finance term (typically 60)
 * @param leaseTermMonths - Lease term (typically 36)
 * @returns Comparison object with both options
 */
export function compareFinancingVsLeasing(
  carPrice: number,
  downPayment: number,
  creditScore: number,
  financeTermMonths: number = 60,
  leaseTermMonths: number = 36
) {
  const interestRate = getInterestRateByCreditScore(creditScore);
  const loanAmount = carPrice - downPayment;
  
  // Financing calculations
  const financeMonthly = calculateMonthlyPayment(
    loanAmount,
    interestRate,
    financeTermMonths / 12
  );
  const financeTotal = calculateTotalCost(financeMonthly, financeTermMonths);
  const financeInterest = financeTotal - loanAmount;
  
  // Leasing calculations (typically 60% of financing payment)
  const leaseMonthly = financeMonthly * 0.60;
  const leaseTotal = leaseMonthly * leaseTermMonths;
  
  return {
    financing: {
      monthlyPayment: Math.round(financeMonthly * 100) / 100,
      totalCost: Math.round(financeTotal),
      totalInterest: Math.round(financeInterest),
      interestRate,
      ownership: true,
    },
    leasing: {
      monthlyPayment: Math.round(leaseMonthly * 100) / 100,
      totalCost: Math.round(leaseTotal),
      termMonths: leaseTermMonths,
      ownership: false,
    },
    savings: {
      monthlyDifference: Math.round((financeMonthly - leaseMonthly) * 100) / 100,
      percentSavings: Math.round(((financeMonthly - leaseMonthly) / financeMonthly) * 100),
    },
  };
}

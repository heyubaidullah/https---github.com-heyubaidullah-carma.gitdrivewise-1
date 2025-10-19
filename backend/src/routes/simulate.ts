/**
 * Finance Simulation Route
 * Calculates financing and leasing options based on user inputs
 * 
 * Accepts: income, creditScore, downPayment, loanTerm, interestRate
 * Returns: monthlyPayment, totalCost, comparison between finance vs lease
 */

import { Env } from '../index';
import { calculateMonthlyPayment, calculateTotalCost } from '../utils/finance';
import { saveSession } from '../utils/db';

interface SimulateRequest {
  income: number;
  creditScore: number;
  downPayment: number;
  loanTerm: number; // in months
  interestRate?: number;
  carPrice?: number;
}

interface SimulateResponse {
  financing: {
    monthlyPayment: number;
    totalCost: number;
    totalInterest: number;
    interestRate: number;
    loanAmount: number;
  };
  leasing: {
    monthlyPayment: number;
    totalCost: number;
    term: number;
    estimatedMileage: number;
  };
  recommendation: string;
  affordabilityScore: number;
}

/**
 * Determine interest rate based on credit score
 */
function getInterestRateByCreditScore(creditScore: number): number {
  if (creditScore >= 780) return 3.0;
  if (creditScore >= 720) return 4.0;
  if (creditScore >= 680) return 5.5;
  if (creditScore >= 640) return 7.5;
  if (creditScore >= 600) return 10.0;
  return 14.0;
}

/**
 * Calculate estimated car price based on income (30% rule)
 */
function calculateAffordableCarPrice(annualIncome: number, loanTermMonths: number): number {
  const monthlyIncome = annualIncome / 12;
  const maxMonthlyPayment = monthlyIncome * 0.30;
  return maxMonthlyPayment * loanTermMonths;
}

/**
 * Generate personalized recommendation
 */
function generateRecommendation(
  financingMonthly: number,
  leasingMonthly: number,
  creditScore: number,
  monthlyIncome: number
): string {
  const financingRatio = financingMonthly / monthlyIncome;
  const savings = financingMonthly - leasingMonthly;

  if (creditScore >= 720 && financingRatio < 0.25) {
    return `With your excellent credit score of ${creditScore}, financing offers great long-term value. You'll own the vehicle and build equity.`;
  }

  if (savings > 100) {
    return `Leasing saves you $${Math.round(savings)}/month ($${Math.round(savings * 36)} over 3 years). Great if you like upgrading vehicles frequently.`;
  }

  if (financingRatio > 0.30) {
    return `Your monthly payment is ${(financingRatio * 100).toFixed(1)}% of your income. Consider a lower-priced vehicle or larger down payment to stay within the 25-30% budget guideline.`;
  }

  return `Both options work for your budget. Finance if you plan to keep the car long-term, lease for lower monthly payments and flexibility.`;
}

/**
 * Main simulation route handler
 */
export async function simulateRoute(request: Request, env: Env): Promise<Response> {
  try {
    // Parse request body
    const body = await request.json() as SimulateRequest;
    
    // Validate required fields
    if (!body.income || !body.creditScore || body.downPayment === undefined || !body.loanTerm) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: income, creditScore, downPayment, loanTerm' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { income, creditScore, downPayment, loanTerm } = body;

    // Calculate interest rate if not provided
    const interestRate = body.interestRate || getInterestRateByCreditScore(creditScore);

    // Estimate car price based on income if not provided
    const carPrice = body.carPrice || Math.min(
      calculateAffordableCarPrice(income, loanTerm),
      40000 // Cap at $40k for reasonable recommendation
    );

    // Calculate loan amount
    const loanAmount = Math.max(carPrice - downPayment, 0);

    // --- FINANCING CALCULATIONS ---
    const financingMonthly = calculateMonthlyPayment(
      loanAmount,
      interestRate,
      loanTerm / 12
    );
    const financingTotal = calculateTotalCost(financingMonthly, loanTerm);
    const totalInterest = financingTotal - loanAmount;

    // --- LEASING CALCULATIONS ---
    // Leasing typically has lower monthly payments (55-65% of financing)
    // Standard lease terms: 36 months, 12k miles/year
    const leaseTerm = 36;
    const leaseMonthly = financingMonthly * 0.60; // 60% of financing payment
    const leaseTotal = leaseMonthly * leaseTerm;

    // --- AFFORDABILITY ANALYSIS ---
    const monthlyIncome = income / 12;
    const affordabilityScore = Math.min(
      100,
      Math.round((1 - (financingMonthly / monthlyIncome / 0.30)) * 100)
    );

    // Generate recommendation
    const recommendation = generateRecommendation(
      financingMonthly,
      leaseMonthly,
      creditScore,
      monthlyIncome
    );

    // Prepare response
    const response: SimulateResponse = {
      financing: {
        monthlyPayment: Math.round(financingMonthly * 100) / 100,
        totalCost: Math.round(financingTotal),
        totalInterest: Math.round(totalInterest),
        interestRate: Math.round(interestRate * 100) / 100,
        loanAmount: Math.round(loanAmount),
      },
      leasing: {
        monthlyPayment: Math.round(leaseMonthly * 100) / 100,
        totalCost: Math.round(leaseTotal),
        term: leaseTerm,
        estimatedMileage: 12000,
      },
      recommendation,
      affordabilityScore: Math.max(0, affordabilityScore),
    };

    // Save session to database (async, don't wait)
    try {
      if (env.DB) {
        await saveSession(env.DB, {
          userId: 1, // Default user for demo
          planType: 'financing',
          monthlyPayment: response.financing.monthlyPayment,
          interestRate: response.financing.interestRate,
        });
      }
    } catch (dbError) {
      console.error('Failed to save session to DB:', dbError);
      // Don't fail the request if DB save fails
    }

    return new Response(JSON.stringify(response), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });

  } catch (error: any) {
    console.error('Simulation error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process simulation', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
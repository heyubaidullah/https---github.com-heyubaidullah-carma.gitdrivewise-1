// frontend/src/utils/types.ts

// TypeScript types and interfaces used in the DriveWise application

// User type representing a user in the system
export interface User {
    id: number;
    name: string;
    income: number;
    credit_score: number;
    preferences: UserPreferences;
}

// UserPreferences type representing user preferences for car recommendations
export interface UserPreferences {
    budget: number;
    lifestyle: string; // e.g., "family", "single", "student"
}

// Session type representing a financing session for a user
export interface Session {
    id: number;
    user_id: number;
    plan_type: 'lease' | 'finance';
    monthly_payment: number;
    interest_rate: number;
}

// Recommendation type representing a car recommendation
export interface Recommendation {
    id: number;
    model_name: string;
    budget_range: string; // e.g., "$20,000 - $30,000"
    lifestyle_tag: string; // e.g., "family", "adventure"
}

// FinancingOptions type representing the result of financing calculations
export interface FinancingOptions {
    monthlyPayment: number;
    totalCost: number;
    interestRate: number;
    loanTerm: number; // in months
}
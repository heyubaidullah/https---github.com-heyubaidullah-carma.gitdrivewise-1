/**
 * Car Recommendation Route
 * Suggests Toyota models based on budget and lifestyle preferences
 * 
 * Accepts: income, creditScore, lifestyle, budget
 * Returns: Array of recommended Toyota models with pricing and features
 */

import { Env } from '../index';
import { TOYOTA_MODELS, ToyotaModel } from '../data/toyotaModels';

interface RecommendRequest {
  income: number;
  creditScore: number;
  lifestyle: string;
  budget?: number; // Monthly budget
}

interface RecommendResponse {
  recommendations: Array<ToyotaModel & { matchScore: number; reasoning: string }>;
  budgetAnalysis: {
    affordableRange: { min: number; max: number };
    monthlyBudget: number;
  };
}

/**
 * Calculate match score for a model based on user profile
 */
function calculateMatchScore(
  model: ToyotaModel,
  income: number,
  creditScore: number,
  lifestyle: string,
  monthlyBudget: number
): number {
  let score = 0;

  // Budget match (40 points)
  if (model.monthlyPayment <= monthlyBudget) {
    const budgetUtilization = model.monthlyPayment / monthlyBudget;
    if (budgetUtilization <= 0.8) {
      score += 40; // Well within budget
    } else if (budgetUtilization <= 0.95) {
      score += 30; // Close to budget
    } else {
      score += 20; // At budget limit
    }
  } else {
    score += 5; // Over budget, but still show
  }

  // Lifestyle match (30 points)
  if (model.lifestyleTag.toLowerCase().includes(lifestyle.toLowerCase())) {
    score += 30;
  } else {
    // Partial match for related categories
    const lifestyleMap: { [key: string]: string[] } = {
      family: ['commuter', 'suv'],
      adventure: ['suv', 'truck'],
      commuter: ['family', 'eco'],
      eco: ['commuter'],
      luxury: ['family', 'suv'],
      work: ['truck', 'adventure'],
    };
    const related = lifestyleMap[lifestyle.toLowerCase()] || [];
    if (related.some(tag => model.lifestyleTag.toLowerCase().includes(tag))) {
      score += 15;
    }
  }

  // Credit score bonus (20 points)
  if (creditScore >= 750) {
    score += 20; // Excellent credit, all options available
  } else if (creditScore >= 700) {
    score += 15;
  } else if (creditScore >= 650) {
    score += 10;
  } else {
    score += 5;
  }

  // Value rating (10 points)
  score += model.valueRating;

  return Math.min(score, 100);
}

/**
 * Generate reasoning for recommendation
 */
function generateReasoning(
  model: ToyotaModel,
  matchScore: number,
  lifestyle: string,
  monthlyBudget: number
): string {
  const reasons: string[] = [];

  // Budget fit
  if (model.monthlyPayment <= monthlyBudget * 0.8) {
    reasons.push('comfortably within your budget');
  } else if (model.monthlyPayment <= monthlyBudget) {
    reasons.push('fits your budget');
  }

  // Lifestyle match
  if (model.lifestyleTag.toLowerCase().includes(lifestyle.toLowerCase())) {
    reasons.push(`perfect for your ${lifestyle} lifestyle`);
  }

  // Features
  if (model.features.length >= 5) {
    reasons.push('packed with features');
  }

  // MPG for commuters/eco
  if ((lifestyle === 'commuter' || lifestyle === 'eco') && model.mpg) {
    const mpgNum = parseInt(model.mpg.split('/')[0]);
    if (mpgNum >= 35) {
      reasons.push('excellent fuel economy');
    }
  }

  // Value
  if (model.valueRating >= 8) {
    reasons.push('outstanding value');
  }

  return reasons.length > 0
    ? `Great choice - ${reasons.join(', ')}.`
    : 'A solid Toyota option for your needs.';
}

/**
 * Main recommendation route handler
 */
export async function recommendRoute(request: Request, env: Env): Promise<Response> {
  try {
    // Parse request body
    const body = await request.json() as RecommendRequest;

    // Validate required fields
    if (!body.income || !body.creditScore || !body.lifestyle) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: income, creditScore, lifestyle' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { income, creditScore, lifestyle } = body;

    // Calculate affordable monthly budget (25-30% of monthly income)
    const monthlyIncome = income / 12;
    const monthlyBudget = body.budget || monthlyIncome * 0.28;

    // Calculate affordable price range
    const minAffordable = monthlyBudget * 0.5 * 60; // 50% of budget over 5 years
    const maxAffordable = monthlyBudget * 60; // Full budget over 5 years

    // Score and filter models
    const scoredModels = TOYOTA_MODELS.map((model) => ({
      ...model,
      matchScore: calculateMatchScore(model, income, creditScore, lifestyle, monthlyBudget),
      reasoning: '',
    }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 6); // Top 6 recommendations

    // Add reasoning to each recommendation
    const recommendations = scoredModels.map((model) => ({
      ...model,
      reasoning: generateReasoning(model, model.matchScore, lifestyle, monthlyBudget),
    }));

    const response: RecommendResponse = {
      recommendations,
      budgetAnalysis: {
        affordableRange: {
          min: Math.round(minAffordable),
          max: Math.round(maxAffordable),
        },
        monthlyBudget: Math.round(monthlyBudget),
      },
    };

    return new Response(JSON.stringify(response), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error: any) {
    console.error('Recommendation error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to get recommendations', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
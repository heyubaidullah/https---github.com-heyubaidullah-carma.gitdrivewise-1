/**
 * AI Chat Route
 * Connects to Cloudflare Workers AI for conversational financial coaching
 * 
 * Accepts: message (user's question)
 * Returns: AI-generated response about financing, leasing, and car buying advice
 */

import { Env } from '../index';

interface ChatRequest {
  message: string;
  context?: {
    income?: number;
    creditScore?: number;
    carModel?: string;
  };
}

interface ChatResponse {
  response: string;
  timestamp: string;
}

/**
 * System prompt for AI financial coach
 */
const SYSTEM_PROMPT = `You are DriveWise AI, an expert Toyota financing advisor and financial coach. Your role is to:

1. Help users understand financing vs leasing options
2. Explain how credit scores impact interest rates and monthly payments
3. Provide guidance on down payments and loan terms
4. Recommend budget-appropriate vehicles
5. Explain car buying terminology (APR, residual value, money factor, etc.)

Guidelines:
- Be friendly, conversational, and empathetic
- Use simple language, avoid jargon when possible
- Provide specific, actionable advice
- Keep responses concise (2-3 paragraphs max)
- Focus on Toyota vehicles and financing
- Always consider the user's financial wellbeing
- If asked about specific numbers, provide realistic examples

Example topics you can discuss:
- "Should I lease or finance?"
- "How does my credit score affect my rate?"
- "What's a good down payment amount?"
- "Explain the difference between APR and interest rate"
- "What Toyota model fits my budget?"`;

/**
 * Fallback responses when AI is unavailable
 */
const FALLBACK_RESPONSES: { [key: string]: string } = {
  lease_vs_finance: `Great question! Here's a quick comparison:

**Leasing** typically offers:
- Lower monthly payments (usually 40-60% less than financing)
- Ability to drive a new car every 2-3 years
- Lower upfront costs
- Mileage restrictions apply
- No ownership at end of term

**Financing** provides:
- Vehicle ownership once paid off
- No mileage limits
- Ability to modify/customize
- Better long-term value if keeping car 5+ years
- Higher monthly payments but build equity

The best choice depends on your driving habits and financial goals. Lease if you drive <12k miles/year and like new cars. Finance if you want to own long-term.`,

  credit_score: `Your credit score plays a huge role in your financing options:

**Excellent (780+)**: ~3.0-3.5% APR - Save thousands over loan life
**Good (720-779)**: ~4.0-5.0% APR - Competitive rates available
**Fair (680-719)**: ~5.5-7.0% APR - Decent options
**Poor (640-679)**: ~7.5-10% APR - Higher payments
**Bad (<640)**: 10%+ APR - Consider improving score first

Even a 50-point improvement can save you $1,500-$3,000 over a 5-year loan. Tips to improve: Pay bills on time, reduce credit utilization, don't close old accounts.`,

  down_payment: `A solid down payment strategy can save you money:

**Ideal**: 20% of vehicle price
- Avoids being "upside down" on loan
- Reduces monthly payments significantly
- Often qualifies for better interest rates
- Reduces total interest paid

**Minimum**: 10% is acceptable
- Still provides cushion against depreciation
- Lowers monthly burden

**Example**: On a $30,000 Toyota:
- 20% down = $6,000 → ~$415/mo at 5% for 60 months
- 10% down = $3,000 → ~$475/mo (costs $1,200+ more in interest)

If you can't afford 10%, consider a less expensive model. Your financial security is more important than getting the fanciest car.`,

  apr_vs_interest: `APR and interest rate are related but different:

**Interest Rate**: The cost to borrow money, expressed as a percentage. This is what the lender charges you for the loan amount.

**APR (Annual Percentage Rate)**: Includes the interest rate PLUS all other fees (origination, processing, etc.). It's the "true" cost of the loan.

**Example**:
- Interest Rate: 5.0%
- APR: 5.3% (includes $500 in fees)

**Why it matters**: Always compare APRs, not just interest rates, when shopping for loans. A loan with 5% interest but high fees might cost more than one at 5.5% with no fees.

For Toyota financing, typical APRs range from 3-7% depending on your credit score and current promotions.`,

  default: `I'm here to help with your Toyota financing questions! I can assist with:

• Comparing leasing vs financing options
• Understanding how credit scores affect rates
• Calculating down payments and monthly budgets
• Explaining loan terms and car buying concepts
• Recommending Toyota models for your budget
• Tips for getting the best deal

What specific question do you have about financing your Toyota?`,
};

/**
 * Determine fallback response based on message content
 */
function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('lease') || lowerMessage.includes('leasing')) {
    return FALLBACK_RESPONSES.lease_vs_finance;
  }
  if (lowerMessage.includes('credit') || lowerMessage.includes('score')) {
    return FALLBACK_RESPONSES.credit_score;
  }
  if (lowerMessage.includes('down payment') || lowerMessage.includes('downpayment')) {
    return FALLBACK_RESPONSES.down_payment;
  }
  if (lowerMessage.includes('apr') || lowerMessage.includes('interest')) {
    return FALLBACK_RESPONSES.apr_vs_interest;
  }

  return FALLBACK_RESPONSES.default;
}

/**
 * Main chat route handler
 */
export async function chatRoute(request: Request, env: Env): Promise<Response> {
  try {
    // Parse request body
    const body = await request.json() as ChatRequest;

    // Validate message
    if (!body.message || body.message.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { message, context } = body;

    // Add context to message if provided
    let enrichedMessage = message;
    if (context) {
      const contextParts = [];
      if (context.income) contextParts.push(`annual income of $${context.income.toLocaleString()}`);
      if (context.creditScore) contextParts.push(`credit score of ${context.creditScore}`);
      if (context.carModel) contextParts.push(`interested in ${context.carModel}`);

      if (contextParts.length > 0) {
        enrichedMessage = `User has ${contextParts.join(', ')}. Their question: ${message}`;
      }
    }

    let aiResponse: string;

    // Try to use Cloudflare Workers AI
    try {
      if (!env.AI) {
        throw new Error('AI binding not available');
      }

      const aiResult = await env.AI.run('@cf/meta/llama-2-7b-chat-int8', {
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: enrichedMessage },
        ],
        max_tokens: 512,
        temperature: 0.7,
        top_p: 0.9,
      });

      // Extract response from AI result
      aiResponse = aiResult.response || aiResult.text || '';

      // If AI response is empty or too short, use fallback
      if (!aiResponse || aiResponse.trim().length < 20) {
        throw new Error('AI response too short');
      }

    } catch (aiError: any) {
      console.warn('AI service unavailable, using fallback:', aiError.message);
      // Use intelligent fallback based on message content
      aiResponse = getFallbackResponse(message);
    }

    const response: ChatResponse = {
      response: aiResponse.trim(),
      timestamp: new Date().toISOString(),
    };

    return new Response(JSON.stringify(response), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });

  } catch (error: any) {
    console.error('Chat error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to process chat message',
        details: error.message,
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
/**
 * DriveWise (Carma) - Main Worker Entry Point
 * AI-powered Toyota Financing Advisor API
 * 
 * Routes:
 * - POST /api/simulate - Calculate financing/leasing options
 * - POST /api/recommend - Get Toyota model recommendations
 * - POST /api/chat - AI-powered financial coaching
 * - GET /api/health - Health check endpoint
 */

import { Router } from 'itty-router';
import { simulateRoute } from './routes/simulate';
import { recommendRoute } from './routes/recommend';
import { chatRoute } from './routes/chat';

// Environment interface for type safety
export interface Env {
  DB: D1Database;
  AI: any;
  CLOUDFLARE_API_KEY?: string;
  NESSIE_KEY?: string;
  ENVIRONMENT?: string;
}

// CORS headers for cross-origin requests
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
};

// Helper function to create JSON responses with CORS
function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders,
  });
}

// Error handler
function errorResponse(message: string, status = 500) {
  return jsonResponse({ error: message }, status);
}

// Create router instance
const router = Router();

/**
 * Health check endpoint
 */
router.get('/api/health', () => {
  return jsonResponse({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'DriveWise API',
    version: '1.0.0',
  });
});

/**
 * Finance simulation endpoint
 * Calculates monthly payments for financing vs leasing
 */
router.post('/api/simulate', async (request: Request, env: Env) => {
  try {
    return await simulateRoute(request, env);
  } catch (error: any) {
    console.error('Simulate route error:', error);
    return errorResponse(error.message || 'Failed to simulate financing');
  }
});

/**
 * Car recommendation endpoint
 * Suggests Toyota models based on budget and lifestyle
 */
router.post('/api/recommend', async (request: Request, env: Env) => {
  try {
    return await recommendRoute(request, env);
  } catch (error: any) {
    console.error('Recommend route error:', error);
    return errorResponse(error.message || 'Failed to get recommendations');
  }
});

/**
 * AI chat endpoint
 * Connects to Cloudflare Workers AI for financial coaching
 */
router.post('/api/chat', async (request: Request, env: Env) => {
  try {
    return await chatRoute(request, env);
  } catch (error: any) {
    console.error('Chat route error:', error);
    return errorResponse(error.message || 'Failed to process chat message');
  }
});

/**
 * Handle OPTIONS requests for CORS preflight
 */
router.options('*', () => {
  return new Response(null, {
    headers: corsHeaders,
  });
});

/**
 * 404 handler for unknown routes
 */
router.all('*', () => {
  return errorResponse('Route not found', 404);
});

/**
 * Main fetch handler - entry point for all requests
 */
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      // Log request in development
      if (env.ENVIRONMENT === 'development') {
        console.log(`${request.method} ${new URL(request.url).pathname}`);
      }

      // Handle the request through the router
      return router.handle(request, env, ctx);
    } catch (error: any) {
      console.error('Worker error:', error);
      return errorResponse('Internal server error', 500);
    }
  },
};
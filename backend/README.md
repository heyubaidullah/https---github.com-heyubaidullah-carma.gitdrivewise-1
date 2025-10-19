# DriveWise Backend - Cloudflare Workers API

AI-powered Toyota Financing Advisor backend built with Cloudflare Workers, D1 Database, and Workers AI.

## 🏗️ Architecture

- **Runtime**: Cloudflare Workers (Edge computing)
- **Language**: TypeScript
- **Database**: Cloudflare D1 (SQLite)
- **AI**: Cloudflare Workers AI (@cf/meta/llama-2-7b-chat-int8)
- **Router**: itty-router

## 📁 Project Structure

```
backend/
├── src/
│   ├── index.ts              # Main worker entry point
│   ├── routes/
│   │   ├── simulate.ts       # Finance/lease calculations
│   │   ├── recommend.ts      # Car recommendations
│   │   └── chat.ts           # AI chat assistant
│   ├── data/
│   │   └── toyotaModels.ts   # Toyota models dataset
│   └── utils/
│       ├── finance.ts        # Financial calculations
│       └── db.ts             # Database helpers
├── package.json
├── tsconfig.json
├── wrangler.toml             # Cloudflare Workers config
└── .env.example
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Cloudflare account (free tier works)
- Wrangler CLI installed globally: `npm install -g wrangler`

### Installation

1. **Clone and install dependencies**:
```bash
cd backend
npm install
```

2. **Login to Cloudflare**:
```bash
wrangler login
```

3. **Create D1 Database**:
```bash
npm run db:create
```

This will output a database ID. Copy it and update `wrangler.toml`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "carma_db"
database_id = "YOUR_DATABASE_ID_HERE"  # Replace with actual ID
```

4. **Run database migrations**:
```bash
npm run db:migrate
npm run db:seed
```

5. **Set up environment variables** (optional):
```bash
cp .env.example .env
# Edit .env with your values
```

6. **Set secrets for production**:
```bash
wrangler secret put CLOUDFLARE_API_KEY
wrangler secret put NESSIE_KEY
```

### Development

Start local development server:
```bash
npm run dev
```

The API will be available at `http://localhost:8787`

### Testing Endpoints

**Health Check**:
```bash
curl http://localhost:8787/api/health
```

**Simulate Financing**:
```bash
curl -X POST http://localhost:8787/api/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "income": 75000,
    "creditScore": 720,
    "downPayment": 5000,
    "loanTerm": 60
  }'
```

**Get Recommendations**:
```bash
curl -X POST http://localhost:8787/api/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "income": 75000,
    "creditScore": 720,
    "lifestyle": "family"
  }'
```

**Chat with AI**:
```bash
curl -X POST http://localhost:8787/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Should I lease or finance a Toyota?"
  }'
```

## 📡 API Endpoints

### `POST /api/simulate`

Calculate financing and leasing options.

**Request Body**:
```json
{
  "income": 75000,
  "creditScore": 720,
  "downPayment": 5000,
  "loanTerm": 60,
  "carPrice": 30000  // optional
}
```

**Response**:
```json
{
  "financing": {
    "monthlyPayment": 458.33,
    "totalCost": 27500,
    "totalInterest": 2500,
    "interestRate": 4.0,
    "loanAmount": 25000
  },
  "leasing": {
    "monthlyPayment": 275.00,
    "totalCost": 9900,
    "term": 36,
    "estimatedMileage": 12000
  },
  "recommendation": "With your excellent credit...",
  "affordabilityScore": 85
}
```

### `POST /api/recommend`

Get Toyota model recommendations.

**Request Body**:
```json
{
  "income": 75000,
  "creditScore": 720,
  "lifestyle": "family"
}
```

**Response**:
```json
{
  "recommendations": [
    {
      "id": 2,
      "modelName": "Toyota Camry",
      "monthlyPayment": 450,
      "matchScore": 92,
      "reasoning": "Great choice - fits your budget, perfect for your family lifestyle.",
      "features": ["..."],
      "mpg": "28 city / 39 highway"
    }
  ],
  "budgetAnalysis": {
    "affordableRange": { "min": 18750, "max": 31250 },
    "monthlyBudget": 1750
  }
}
```

### `POST /api/chat`

AI-powered financial coaching.

**Request Body**:
```json
{
  "message": "What's better for me: lease or finance?",
  "context": {
    "income": 75000,
    "creditScore": 720
  }
}
```

**Response**:
```json
{
  "response": "Great question! Here's what you should consider...",
  "timestamp": "2024-10-19T12:00:00.000Z"
}
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT,
    income REAL,
    credit_score INTEGER,
    preferences TEXT,
    created_at TEXT
);
```

### Sessions Table
```sql
CREATE TABLE sessions (
    id INTEGER PRIMARY KEY,
    user_id INTEGER,
    plan_type TEXT,  -- 'financing' | 'leasing' | 'cash'
    monthly_payment REAL,
    interest_rate REAL,
    created_at TEXT
);
```

### Recommendations Table
```sql
CREATE TABLE recommendations (
    id INTEGER PRIMARY KEY,
    model_name TEXT,
    budget_range TEXT,
    lifestyle_tag TEXT,
    created_at TEXT
);
```

## 🔧 Database Management

**Query database locally**:
```bash
wrangler d1 execute carma_db --command "SELECT * FROM users"
```

**Query remote database**:
```bash
wrangler d1 execute carma_db --remote --command "SELECT * FROM users"
```

**Reset database**:
```bash
# Drop and recreate
wrangler d1 execute carma_db --file=../database/schema.sql
wrangler d1 execute carma_db --file=../database/seed.sql
```

## 🚢 Deployment

Deploy to Cloudflare Workers:

```bash
npm run deploy
```

Your API will be available at:
`https://carma-backend.YOUR_SUBDOMAIN.workers.dev`

### Production Checklist

- [ ] Update `account_id` in `wrangler.toml`
- [ ] Set production secrets: `wrangler secret put KEY_NAME`
- [ ] Run migrations on remote DB: `npm run db:migrate -- --remote`
- [ ] Update frontend API URL to point to workers.dev URL
- [ ] Enable rate limiting if needed
- [ ] Set up custom domain (optional)

## 🧪 Testing

**TypeScript type checking**:
```bash
npm run typecheck
```

**Lint code**:
```bash
npm run lint
```

**Test specific route locally**:
```bash
# Start dev server
npm run dev

# In another terminal
curl -X POST http://localhost:8787/api/simulate \
  -H "Content-Type: application/json" \
  -d '{"income":75000,"creditScore":720,"downPayment":5000,"loanTerm":60}'
```

## 📊 Monitoring

View worker logs:
```bash
wrangler tail
```

View logs with filtering:
```bash
wrangler tail --format pretty
```

## 🔐 Security Notes

- Never commit `.env` file or secrets to git
- Use `wrangler secret put` for production secrets
- D1 database is not publicly accessible
- CORS is configured for frontend access only
- Rate limiting recommended for production

## 🤝 Contributing

1. Make changes in feature branch
2. Run `npm run typecheck` to verify types
3. Test locally with `npm run dev`
4. Deploy to preview: `wrangler deploy --env preview`
5. Test preview deployment
6. Merge and deploy to production

## 📝 Notes

- **AI Responses**: Falls back to intelligent responses if Workers AI is unavailable
- **Database**: D1 is serverless SQLite, perfect for this use case
- **Edge Computing**: API runs on Cloudflare's global network for low latency
- **Cost**: Free tier includes 100k requests/day and 5GB D1 storage

## 🛠️ Troubleshooting

**Error: "Database not found"**
- Run `npm run db:create` and update `database_id` in wrangler.toml

**Error: "AI binding not available"**
- Check that `[ai]` binding is in wrangler.toml
- AI may not be available in dev mode; deploy to test

**CORS errors**
- Verify frontend URL is allowed in CORS headers
- Check browser network tab for preflight OPTIONS requests

**Type errors**
- Run `npm run typecheck` to see all TypeScript errors
- Ensure `@cloudflare/workers-types` is installed

## 📚 Resources

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [D1 Database Docs](https://developers.cloudflare.com/d1/)
- [Workers AI Docs](https://developers.cloudflare.com/workers-ai/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/)

## 📄 License

MIT License - feel free to use this for your projects!

---

Built with ❤️ using Cloudflare Workers

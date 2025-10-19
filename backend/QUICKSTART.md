# 🚀 DriveWise Backend - Quick Start Guide

Get your DriveWise backend running in **5 minutes**!

## Step-by-Step Setup

### 1️⃣ Install Dependencies (30 seconds)

```bash
cd backend
npm install
```

### 2️⃣ Login to Cloudflare (1 minute)

```bash
# Install wrangler globally if you haven't
npm install -g wrangler

# Login (opens browser)
wrangler login
```

### 3️⃣ Create Database (30 seconds)

```bash
# Create D1 database
npm run db:create
```

**Important**: Copy the `database_id` from the output and update `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "carma_db"
database_id = "abc123..."  # ← Paste your ID here
```

### 4️⃣ Setup Database (30 seconds)

```bash
# Run migrations
npm run db:migrate

# Seed with demo data
npm run db:seed
```

### 5️⃣ Start Development Server (10 seconds)

```bash
npm run dev
```

**✅ You're live!** API running at `http://localhost:8787`

---

## Quick Test

Open a new terminal and test the API:

```bash
# Health check
curl http://localhost:8787/api/health

# Test financing calculator
curl -X POST http://localhost:8787/api/simulate \
  -H "Content-Type: application/json" \
  -d '{"income":75000,"creditScore":720,"downPayment":5000,"loanTerm":60}'

# Get car recommendations
curl -X POST http://localhost:8787/api/recommend \
  -H "Content-Type: application/json" \
  -d '{"income":75000,"creditScore":720,"lifestyle":"family"}'

# Chat with AI
curl -X POST http://localhost:8787/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Should I lease or finance?"}'
```

---

## Deploy to Production

```bash
# Deploy to Cloudflare Workers
npm run deploy
```

Your API will be live at:
`https://carma-backend.YOUR_SUBDOMAIN.workers.dev`

---

## Troubleshooting

**Problem**: `Database not found`
- **Solution**: Make sure you updated `database_id` in `wrangler.toml` after running `npm run db:create`

**Problem**: `AI binding not available`
- **Solution**: AI works in production. For local testing, the API falls back to smart responses

**Problem**: CORS errors from frontend
- **Solution**: Make sure frontend is calling `http://localhost:8787` (or your deployed URL)

**Problem**: TypeScript errors
- **Solution**: Run `npm run typecheck` to see all errors

---

## Next Steps

1. **Update Frontend**: Point frontend API URL to your worker URL
2. **Custom Domain**: Add custom domain in Cloudflare dashboard
3. **Monitoring**: Run `wrangler tail` to view logs
4. **Database Query**: Use `wrangler d1 execute carma_db --command "SELECT * FROM users"`

---

## Useful Commands

```bash
# Development
npm run dev              # Start local dev server
npm run typecheck        # Check TypeScript types
npm run lint            # Lint code

# Database
npm run db:create       # Create D1 database
npm run db:migrate      # Run schema migrations
npm run db:seed         # Seed demo data
npm run db:query        # Run custom SQL query

# Deployment
npm run deploy          # Deploy to production
wrangler tail           # View production logs
wrangler tail --format pretty  # Pretty logs
```

---

## Environment Variables (Optional)

For production, set secrets:

```bash
wrangler secret put CLOUDFLARE_API_KEY
wrangler secret put NESSIE_KEY
```

---

## Questions?

- Check the main [README.md](./README.md) for detailed docs
- View [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- Check [D1 Database Docs](https://developers.cloudflare.com/d1/)

---

**🎉 You're all set! Happy coding!**

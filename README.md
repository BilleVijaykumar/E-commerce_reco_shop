# Scalable E‑commerce Platform with Recommendation Engine

**Stack:** MERN (MongoDB, Express, React, Node.js), Redis, Docker  
**Features:** JWT auth, catalog search/filter, cart, orders, mock payments, Redis caching, rate limiting, simple recos.

## Run (Docker Compose)
```bash
cp backend/.env.example backend/.env
docker compose up -d --build
# Visit: http://localhost:5173
```
Seed products:
```bash
docker compose exec backend node scripts/seed.js
```

## Endpoints
- POST `/api/auth/register`, POST `/api/auth/login`
- GET `/api/products` (query: q, category, minPrice, maxPrice, page, limit) — cached in Redis
- POST `/api/products` (auth)
- Cart: GET `/api/cart`, POST `/api/cart/add`, POST `/api/cart/remove` (auth)
- Orders: POST `/api/orders`, GET `/api/orders` (auth)
- Payments: POST `/api/payments/intent` (auth) — mock
- Recommendations: GET `/api/reco/me` (auth)

## Next Steps
- Add Stripe/Razorpay live flows + webhooks
- Elasticsearch for advanced search
- Sharded Mongo Atlas URI for production
- CI/CD to AWS/Vercel

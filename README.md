# UGOCEK DIGITAL SERVICES & TECH STORE

Premium e-commerce + service platform scaffold for Ugocek — Next.js + Tailwind + Prisma (PostgreSQL).

## Project Overview
- Frontend: Next.js (React) with Tailwind CSS (dark mode default)
- Backend: Next.js API routes + Prisma ORM (PostgreSQL)
- Auth: NextAuth (email + Google) planned
- File storage: Cloudinary (planned)
- Payments: Stripe (planned)
- AI integrations: OpenAI (chatbot, assistant), semantic search (planned)

## What I added so far
- Project scaffold: package.json, Next/Tailwind config, TypeScript
- Prisma schema with core models: User, Product, Order, ServiceRequest, File, Review
- Basic pages (`pages/_app.tsx`, `pages/index.tsx`)
- Global styles and theme toggle (dark default)
- Prisma client helper

## Database schema
See `prisma/schema.prisma` for model definitions (PostgreSQL). Key models:
- `User`, `Product`, `Order`, `OrderItem`, `ServiceRequest`, `File`, `Review`

## Setup (local)
1. Copy `.env.example` to `.env` and fill credentials.
2. Install dependencies:

```
npm install
```

3. Generate Prisma client and run migrations:

```
npm run prisma:generate
npm run prisma:migrate
```

4. Run dev server:

```
npm run dev
```

## Next steps (planned)
1. Implement authentication (NextAuth + email + Google)
2. Build product catalog, product pages, filters, and search
3. Cart, Stripe checkout integration and order flow
4. Service request forms, file uploads, and client portal
5. Admin dashboard, analytics, inventory management
6. AI features: chatbot, design brief assistant, price estimator

If you'd like, I can continue now and implement authentication first.
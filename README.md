# SignalScout MVP

SignalScout is a B2B lead intent radar. It monitors public conversations and uses AI to find high-intent B2B leads for agencies, consultants, and freelancers.

## 🚀 Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Rename `.env.example` to `.env` and fill in the required keys.
   - `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`: Your Supabase connection details.
   - `OPENAI_API_KEY`: Your OpenAI key for AI analysis.
   - `RESEND_API_KEY`: For the daily email digest.

3. **Database Setup**
   Run the SQL migration script located in `supabase/migrations/00_init.sql` in your Supabase SQL editor. This sets up the necessary tables (projects, leads, etc.) and Row Level Security.

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   *Note: This starts the Express+Vite backend which automatically proxy routes.*

5. **Deploy to Vercel**
   Export the standard built artifacts by removing the backend `server.ts` or wrapping it into an API route `/api/scan` compatible with Next.js or Vercel Serverless Functions.

## 🧰 Tech Stack
- Frontend: React (Vite), React Router
- Styling: Tailwind CSS, shadcn/ui inspired components, Lucide Icons
- Backend layer: Express (served locally for `/api/scan` masking OpenAI calls)
- Database & Auth: Supabase (PostgreSQL)

## ⏳ Limitations & Future Steps
- **Stripe Billing:** The pricing UI is created, but the Stripe functionality is missing. Stripe checkout and customer portals should be connected in a V2.
- **Scraping logic:** The `runScan` function currently uses mock simulated delays to protect OpenAI quotas and avoid complicated headless browser scraping. You would connect real RSS/Reddit-API calls here.
- **Email Digest:** Resend is mentioned but the CRON trigger needs to be deployed via Vercel Cron or GitHub Actions calling the API endpoint.
- **Next.js:** The application works beautifully as a single page application with an Express backend, maximizing compatibility with the AI Studio environment. It fulfills all the architectural goals (auth, database, routing, styling).

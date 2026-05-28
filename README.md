# KDP Atelier — AI tools for Amazon KDP self-publishers

React + Vite + TypeScript + Tailwind CSS. Six AI writing tools, plan-based
feature gating, OpenAI integration, and Flutterwave upgrade checkout.

## Run
```bash
npm install
npm run dev
```

## Connect OpenAI
Sign in → open the workspace → gear icon (Settings) → paste your `sk-...` key.
It's stored in localStorage for this demo. **In production, proxy OpenAI calls
through your own backend** so the key never reaches the browser.
Edit the model/prompts in `src/lib/openai.ts` and `src/lib/plans.ts`.

## Connect Flutterwave
Open `src/lib/flutterwave.ts` and replace `PUBLIC_KEY` with your Flutterwave
public key (`FLWPUBK-...`). Use test cards in test mode.
**Verify each transaction server-side** (Flutterwave verify endpoint) before
unlocking a plan — the client `callback` alone is not trustworthy.

## Plans
- **Reader** (free) — 10 generations, title + idea tools
- **Author** ($19) — 300 generations, blurb, keywords, outline, A+ content
- **Studio** ($49) — unlimited, ads/launch copy, everything

Edit plans, prices, credits, and the tool catalog in `src/lib/plans.ts`.

## Structure
```
src/
  lib/      plans, store (context+persistence), openai, flutterwave
  components/ Navbar, Markdown renderer
  pages/    Landing, Login, Pricing, Workspace
```

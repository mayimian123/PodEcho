# PodEcho

An AI podcast memory tool that helps listeners keep what they heard, not let it pass through.

🥈 Build with TRAE @Singapore - 2nd place, Top 2%, independently built and shipped in one day.

- Live Demo: https://pod-echo.vercel.app/
- Demo Video: TODO

> The repository is ready for a Vercel demo: podcast data and transcripts ship as static assets, while AI reflection runs through server-side Vercel Functions.

## The Problem

People spend hours listening to thoughtful podcasts, but most insights disappear soon after the episode ends.
Bookmarks and summaries help with recall, but they rarely turn passive listening into active understanding.
PodEcho focuses on the learning loop after listening: mark the moment, reflect with AI, and turn scattered thoughts into a reusable learning report.

## How It Works

```mermaid
flowchart LR
  A["Listen to a podcast"] --> B["Read the transcript"]
  B --> C["Highlight moments worth keeping"]
  C --> D["Deep dive with AI"]
  D --> E["Export a learning report"]
```

Screenshot placeholders:

1. Library view: TODO
2. Transcript and highlight view: TODO
3. Learning report export: TODO

## Product Decisions

- Data source boundary: TODO - explain how the limited podcast dataset shaped the scope of the demo.
- Learning-first interaction: TODO - explain why the product emphasizes reflection instead of becoming another generic summary tool.
- Hackathon delivery tradeoff: TODO - explain what was intentionally kept local or lightweight to ship a working one-day prototype.

## Current Demo Scope

The repository includes a small curated podcast dataset with local transcripts so the core interaction can be tested without needing a crawler.
The main flow is:

1. Browse curated podcast episodes.
2. Open an episode and read its transcript.
3. Highlight text and ask AI to extract or discuss the idea.
4. Save notes and export an HTML/PDF learning report.

## Run Locally

Prerequisites:

- Node.js 18+
- A DeepSeek API key for AI reflection features

Install and build the app:

```bash
npm install
npm run build
```

The curated dataset and transcript files are committed as static assets. Run `npm run data:export` after changing the local source dataset.

Set up the backend:

```bash
cd backend
npm install
cp .env.example .env
```

Then edit `backend/.env`:

```bash
PORT=3000
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Start the app:

```bash
npm run start
```

Open:

```bash
http://localhost:3000
```

Health check:

```bash
curl http://localhost:3000/api/health
```

## Deployment Notes

Connect the GitHub repository to Vercel and add this environment variable for Production and Preview:

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Vercel will run `npm run build`, publish `dist`, and deploy the handlers under `api/ai` as Functions. See [DEPLOY.md](./DEPLOY.md) for the deployment and verification checklist.

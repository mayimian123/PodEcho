# PodEcho

An AI podcast memory tool that helps listeners retain what they hear and turn it into reusable knowledge.

🥈 Build with TRAE @Singapore - 2nd place, Top 2%, independently built and shipped in one day.

- [Live Demo](https://pod-echo.vercel.app/)

> The repository is ready for a Vercel demo: podcast data and transcripts ship as static assets, while AI reflection runs through server-side Vercel Functions.

![PodEcho landing page](./docs/images/landing.png)

## The Problem

People spend hours listening to thoughtful podcasts, but most insights disappear soon after the episode ends.
Bookmarks and summaries help with recall, but they rarely turn passive listening into active understanding.
PodEcho focuses on the learning loop after listening: mark the moment, reflect with AI, and turn scattered thoughts into a reusable learning report.

## Content sources and usage

The current demo library contains a small set of podcast episodes initially discovered through BestBlogs.dev and RSS. PodEcho preserves links to the original publishers wherever available; episode content and related rights remain with their respective creators.

Transcripts and excerpts in this repository are included to demonstrate the learning workflow, not to republish or replace the original episodes. Before a public production release, full transcripts should be replaced with short excerpts unless redistribution permission has been confirmed. Future ingestion is intended for user-provided or authorized audio/RSS sources, with transcription handled through Whisper or a comparable speech-to-text service.

## How It Works

### 1. Find a high-signal episode

![PodEcho podcast memory library](./docs/images/podcast-library.png)

### 2. Select a passage and think with AI

![PodEcho Deep Dive reflection](./docs/images/deep-dive.png)

### 3. Turn reflection into a reusable learning report

<p align="center">
  <img src="./docs/images/learning-report.png" width="520" alt="PodEcho learning report summary" />
</p>

## Product Decisions

- **Curated depth over catalog breadth.** The demo uses a small, reviewed podcast set with full transcripts so the complete learning loop remains reliable without depending on a crawler.
- **Reflection over one-click summarization.** AI starts from a passage the listener chose, preserving user intent and turning passive consumption into an active conversation.
- **A deployable portfolio boundary.** Podcast data ships as static assets, while DeepSeek calls run through Vercel Functions so the public demo stays simple without exposing the API key.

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

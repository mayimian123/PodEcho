# Deploy PodEcho to Vercel

PodEcho is structured as a static Vite frontend with server-side AI Functions:

- Podcast metadata: `public/data/podcasts.json`
- Transcripts: `public/data/transcripts/*.txt`
- AI endpoints: `api/ai/*.ts`
- Secret: `DEEPSEEK_API_KEY`, available only to Vercel Functions

SQLite remains the source dataset for local curation. Every production build runs `npm run data:export`, so the hosted demo does not need a database or persistent filesystem.

## Deploy from GitHub

1. Import the GitHub repository in Vercel.
2. Keep the detected framework as **Vite**.
3. Add `DEEPSEEK_API_KEY` under **Settings > Environment Variables** for Production and Preview.
4. Deploy.

The included `vercel.json` defines the build output and AI Function duration. A paid Vercel plan is not required for a small portfolio demo unless usage grows beyond the Hobby limits.

## Verify the Deployment

Open these URLs on the deployed domain:

```text
/
/data/podcasts.json
/#/browse
```

Then verify the product flow:

1. Open an episode and switch to Transcript.
2. Highlight a passage and use Extract Insight.
3. Start a Deep Dive and confirm the answer streams into the page.
4. Save the reflection and generate the learning report.

If browsing works but AI actions fail, check that `DEEPSEEK_API_KEY` is configured for the deployment environment and inspect the Function logs in Vercel.

## Local Production Run

The existing Express backend is retained for local development and as a fallback:

```bash
npm install
npm run build
cd backend
npm install
cp .env.example .env
```

Set the local secret in `backend/.env`:

```bash
PORT=3000
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Run and open the app:

```bash
npm run start
```

```text
http://localhost:3000
```

## Updating the Demo Dataset

After changing `backend/podcasts.db` or files under `backend/transcripts`, regenerate the static assets:

```bash
npm run data:export
```

Commit the resulting `public/data` changes so GitHub and Vercel use the same reviewed dataset.

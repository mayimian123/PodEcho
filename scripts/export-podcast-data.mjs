import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Database = require('../backend/node_modules/better-sqlite3');

const root = path.resolve(import.meta.dirname, '..');
const db = new Database(path.join(root, 'backend/podcasts.db'), { readonly: true });
const outputDir = path.join(root, 'public/data');
const transcriptOutputDir = path.join(outputDir, 'transcripts');
const transcriptSourceDir = path.join(root, 'backend/transcripts');

fs.mkdirSync(transcriptOutputDir, { recursive: true });

const rows = db.prepare(`
  SELECT id, title, description, host, cover_image, duration, transcription,
         source_url, created_at, audio_url, shownotes
  FROM podcasts
  ORDER BY created_at DESC
`).all();

const podcasts = rows.map((row) => {
  const sourcePath = path.join(transcriptSourceDir, `${row.id}.txt`);
  const transcript = fs.existsSync(sourcePath)
    ? fs.readFileSync(sourcePath, 'utf8')
    : (row.transcription || '');

  fs.writeFileSync(path.join(transcriptOutputDir, `${row.id}.txt`), transcript);

  return {
    id: row.id,
    title: row.title,
    description: row.description || '',
    imageUrl: row.cover_image || '',
    duration: row.duration || 'Unknown',
    date: row.created_at,
    host: row.host || 'Unknown Host',
    audioUrl: row.audio_url || undefined,
    sourceUrl: row.source_url || undefined,
    shownotes: row.shownotes || '',
    tags: [],
  };
});

fs.writeFileSync(
  path.join(outputDir, 'podcasts.json'),
  `${JSON.stringify(podcasts, null, 2)}\n`,
);

console.log(`Exported ${podcasts.length} podcasts to public/data.`);

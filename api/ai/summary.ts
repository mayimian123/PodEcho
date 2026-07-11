import { getDeepSeekClient, jsonError, MODEL } from '../_lib/deepseek.js';

export async function POST(request: Request) {
  try {
    const { podcast_title: title = 'Podcast', stats, notes, shownotes = '' } = await request.json();
    if (!stats || !Array.isArray(notes) || notes.length > 100) {
      return jsonError('Stats and a valid notes array are required.', 400);
    }

    const prompt = `Generate a learning summary for the podcast "${String(title).slice(0, 300)}".

Shownotes:
${String(shownotes).slice(0, 8_000)}

Stats: ${JSON.stringify(stats)}
Notes: ${JSON.stringify(notes).slice(0, 20_000)}

Return strict JSON with: core_insights (2-3 sentences), personal_growth (3 short points), and actionable_tips (1-2 specific actions). Use a warm, encouraging, reader-focused tone.`;

    const response = await getDeepSeekClient().chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: 'You are a learning assistant. Output valid JSON only.' },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.5,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) return jsonError('No summary was generated.', 502);
    return Response.json(JSON.parse(content));
  } catch (error) {
    console.error('DeepSeek summary error:', error);
    return jsonError('Failed to generate summary.', 500);
  }
}

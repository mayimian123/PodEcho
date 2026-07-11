import { getDeepSeekClient, isValidText, jsonError, MODEL } from '../_lib/deepseek.js';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    if (!isValidText(text)) {
      return jsonError('Text is required and must be 12,000 characters or fewer.', 400);
    }

    const response = await getDeepSeekClient().chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are an expert editor. Extract the core insight from the given text in 1-2 concise sentences. Do not add an introduction or conclusion.',
        },
        { role: 'user', content: text },
      ],
      temperature: 0.3,
    });

    return Response.json({
      insight: response.choices[0]?.message?.content || 'Could not extract insight.',
    });
  } catch (error) {
    console.error('DeepSeek extract error:', error);
    return jsonError('Failed to extract insight.', 500);
  }
}

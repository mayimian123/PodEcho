import { getDeepSeekClient, isValidText, jsonError, MODEL } from '../_lib/deepseek.js';

export async function POST(request: Request) {
  try {
    const { original_text: originalText, history } = await request.json();
    if (!isValidText(originalText) || !Array.isArray(history)) {
      return jsonError('Quote and conversation history are required.', 400);
    }

    const conversation = history
      .slice(-12)
      .map((item) => `${item?.role === 'assistant' ? 'ASSISTANT' : 'USER'}: ${String(item?.content || '').slice(0, 2_000)}`)
      .join('\n');

    const response = await getDeepSeekClient().chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'Summarize the listener\'s key takeaway in 1-2 concise sentences. State the insight directly.',
        },
        { role: 'user', content: `Podcast quote: "${originalText}"\n\nConversation:\n${conversation}` },
      ],
      temperature: 0.5,
    });

    return Response.json({
      summary: response.choices[0]?.message?.content || 'Discussion saved.',
    });
  } catch (error) {
    console.error('DeepSeek chat summary error:', error);
    return jsonError('Failed to summarize discussion.', 500);
  }
}

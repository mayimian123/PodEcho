import { getDeepSeekClient, isValidText, jsonError, MODEL } from '../_lib/deepseek.js';

type HistoryItem = { role: 'user' | 'assistant'; content: string };

export async function POST(request: Request) {
  try {
    const { original_text: originalText, history = [], user_message: userMessage } = await request.json();
    if (!isValidText(originalText) || !isValidText(userMessage, 2_000)) {
      return jsonError('Quote and message are required and must be within the size limit.', 400);
    }

    const safeHistory: HistoryItem[] = Array.isArray(history)
      ? history.slice(-10).filter((item): item is HistoryItem =>
          (item?.role === 'user' || item?.role === 'assistant') && isValidText(item?.content, 2_000))
      : [];

    const systemPrompt = `You are a gentle, thoughtful companion helping a listener reflect on this podcast quote: "${originalText}".

Think alongside the listener rather than teaching them. Offer one clear observation, keep a warm conversational tone, and ask no more than one open question. Keep each response between 80 and 120 words.`;

    const stream = await getDeepSeekClient().chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        ...safeHistory,
        { role: 'user', content: userMessage },
      ],
      stream: true,
      temperature: 0.7,
    });

    const encoder = new TextEncoder();
    const body = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content;
            if (content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: content })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          console.error('DeepSeek stream error:', error);
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: 'Stream failed.' })}\n\n`));
          controller.close();
        }
      },
    });

    return new Response(body, {
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
      },
    });
  } catch (error) {
    console.error('DeepSeek deep-dive error:', error);
    return jsonError('Failed to start deep dive.', 500);
  }
}

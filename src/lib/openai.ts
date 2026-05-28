// Direct OpenAI Chat Completions call. In production, proxy this through your
// own backend so the API key never lives in the browser. For this app the
// user supplies their own key (stored locally) for a frontend-only demo.

export interface GenResult {
  text: string;
}

export async function generate(
  apiKey: string,
  system: string,
  userInput: string,
): Promise<GenResult> {
  if (!apiKey) {
    throw new Error('Add your OpenAI API key in Settings to generate.');
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.8,
      max_tokens: 900,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userInput },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    if (res.status === 401) throw new Error('Invalid OpenAI API key.');
    if (res.status === 429) throw new Error('Rate limit / quota exceeded on your OpenAI account.');
    throw new Error(`OpenAI error (${res.status}): ${err.slice(0, 160)}`);
  }

  const data = await res.json();
  const text: string = data?.choices?.[0]?.message?.content ?? '';
  return { text: text.trim() };
}

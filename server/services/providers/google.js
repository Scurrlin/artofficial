import { PROVIDER_TIMEOUT_MS } from '../../config/models.js';

const API_KEY = process.env.GOOGLE_API_KEY;
const ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent';

export async function generate(prompt) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': API_KEY,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE'],
        imageConfig: {
          aspectRatio: '1:1',
        },
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Google Gemini API error (${response.status}): ${err}`);
  }

  const data = await response.json();
  // Nano Banana 3 can return a thought part before the image, so find the image part.
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const base64 = parts.find((part) => !part.thought && part.inlineData?.data)?.inlineData.data;

  if (!base64) {
    const reason = data.promptFeedback?.blockReason || data.candidates?.[0]?.finishReason || 'unknown';
    throw new Error(`Google Gemini returned no image data (reason: ${reason})`);
  }

  return { base64 };
}

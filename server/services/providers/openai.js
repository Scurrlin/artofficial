import OpenAI from 'openai';
import { PROVIDER_TIMEOUT_MS } from '../../config/models.js';

// Retries are off because each one can be billed, while the daily limits count one image.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  timeout: PROVIDER_TIMEOUT_MS,
  maxRetries: 0,
});

export async function generate(prompt) {
  const aiResponse = await openai.images.generate({
    model: 'gpt-image-2.6-sunburst',
    prompt,
    n: 1,
    size: '1024x1024',
    quality: 'high',
  });

  return { base64: aiResponse.data[0].b64_json, usage: aiResponse.usage };
}

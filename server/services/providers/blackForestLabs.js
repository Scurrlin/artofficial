import Replicate from 'replicate';
import { PROVIDER_TIMEOUT_MS } from '../../config/models.js';

const replicate = new Replicate();

export async function generate(prompt) {
  const signal = AbortSignal.timeout(PROVIDER_TIMEOUT_MS);
  const output = await replicate.run('black-forest-labs/flux-3.1-image', {
    input: {
      prompt,
      mode: 'quality',
      aspect_ratio: '1:1',
      resolution: '1k',
    },
    // The default gives up on images that take longer than about a minute, but leaves them running.
    wait: { mode: 'poll' },
    signal,
  });
  // At the time limit, run() cancels the image and returns nothing.
  signal.throwIfAborted();

  const response = await fetch(output.url(), { signal });
  if (!response.ok) {
    throw new Error(`Failed to download Flux image (${response.status})`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  return { base64: buffer.toString('base64') };
}

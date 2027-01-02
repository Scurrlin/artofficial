export const MODEL_REGISTRY = {
  'dall-e-3': {
    provider: null,
    generatable: false,
  },
  'gpt-image-1.5': {
    provider: null,
    generatable: false,
  },
  'nano-banana-2': {
    provider: null,
    generatable: false,
  },
  'flux-2': {
    provider: null,
    generatable: false,
  },
  'gpt-image-2.6-sunburst': {
    provider: 'openai',
  },
  'nano-banana-3': {
    provider: 'google',
  },
  'flux-3.1': {
    provider: 'blackForestLabs',
  },
};

export const DEFAULT_MODEL = 'gpt-image-2.6-sunburst';

// How long any provider gets to return an image.
export const PROVIDER_TIMEOUT_MS = 180_000;

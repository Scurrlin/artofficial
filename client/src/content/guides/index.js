import { lazy } from 'react';

export const GUIDES = {
  'gpt-image-1.5': lazy(() => import('./GptImageGuide')),
  'nano-banana-2': lazy(() => import('./NanoGuide')),
  'flux-2': lazy(() => import('./FluxGuide')),
};

export const GUIDED_MODELS = new Set(Object.keys(GUIDES));

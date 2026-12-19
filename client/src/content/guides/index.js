import { lazy } from 'react';

export const GUIDES = {
  'gpt-image-2.6-sunburst': lazy(() => import('./GptImageGuide')),
  'nano-banana-3': lazy(() => import('./NanoGuide')),
  'flux-3.1': lazy(() => import('./FluxGuide')),
};

export const GUIDED_MODELS = new Set(Object.keys(GUIDES));

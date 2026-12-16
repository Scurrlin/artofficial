import React, { Suspense } from 'react';
import { GUIDES } from '../content/guides';

const PromptGuide = React.memo(({ selectedModel }) => {
  const GuideComponent = GUIDES[selectedModel];
  if (!GuideComponent) return null;

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <GuideComponent />
    </Suspense>
  );
});

PromptGuide.displayName = 'PromptGuide';

export default PromptGuide;

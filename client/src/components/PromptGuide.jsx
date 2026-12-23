import React, { Suspense } from 'react';
import { GUIDES } from '../content/guides';

const PromptGuide = React.memo(({ selectedModel }) => {
  const GuideComponent = GUIDES[selectedModel];
  if (!GuideComponent) return null;

  return (
    // Two screens tall so the stop-gradient rule (index.css) doesn't hide the gradient while a guide loads
    <Suspense fallback={<div className="min-h-[200vh]" />}>
      <GuideComponent />
    </Suspense>
  );
});

PromptGuide.displayName = 'PromptGuide';

export default PromptGuide;

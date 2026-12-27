import React, { memo, useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

import { copyPrompt, downloadImage, looksLikeJson, optimizedImageUrl, placeholderImageUrl, responsiveSrcSet, CARD_SIZES } from '../utils';
import { IMAGE_MODELS, DEFAULT_MODEL_ID } from '../constants';

const Card = ({ _id, name, prompt, photo, priority, modelId, onOpen }) => {
  const isJson = looksLikeJson(prompt);
  const [imgFailed, setImgFailed] = useState(false);
  const showFallback = !photo || imgFailed;
  const fallbackModel =
    IMAGE_MODELS.find((m) => m.id === modelId)
    || IMAGE_MODELS.find((m) => m.id === DEFAULT_MODEL_ID)
    || IMAGE_MODELS[0];
  const fallbackIconLogo = fallbackModel.iconLogo;

  return (
    <div className={`rounded-xl flex flex-col shadow-lg hover:shadow-xl card overflow-hidden ${showFallback ? '' : 'bg-[#10131f]'}`}>
      <div data-post-image={_id} className={`group relative aspect-square overflow-hidden ${showFallback ? '' : 'bg-[#10131f]'}`}>
        {showFallback ? (
          <>
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-white/70 backdrop-blur-md border border-white/30">
              <div
                data-testid="card-fallback"
                aria-label="Image not found"
                role="img"
                className="w-1/2 h-1/2 rounded-xl bg-[#10131f]"
                style={{
                  transform: 'translateZ(0)',
                  maskImage: `url('${fallbackIconLogo}'), linear-gradient(#fff, #fff)`,
                  maskSize: `${75 * (fallbackModel.placeholderScale || 1)}% ${75 * (fallbackModel.placeholderScale || 1)}%, 100% 100%`,
                  maskPosition: 'center, center',
                  maskRepeat: 'no-repeat, no-repeat',
                  maskComposite: 'exclude',
                  WebkitMaskImage: `url('${fallbackIconLogo}'), linear-gradient(#fff, #fff)`,
                  WebkitMaskSize: `${75 * (fallbackModel.placeholderScale || 1)}% ${75 * (fallbackModel.placeholderScale || 1)}%, 100% 100%`,
                  WebkitMaskPosition: 'center, center',
                  WebkitMaskRepeat: 'no-repeat, no-repeat',
                  WebkitMaskComposite: 'xor',
                }}
              />
              <p className="text-[#10131f] text-sm font-semibold">Image not found</p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 flex transition-opacity absolute top-0 left-0 right-0 bg-[#10131f] m-2 p-3 rounded-md justify-between items-center gap-2">
              <p className="text-white text-[13px] truncate">{name}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled
                  className="outline-hidden bg-transparent border-none cursor-not-allowed opacity-50"
                  title="Copy prompt unavailable"
                >
                  <img src="/copy.svg" alt="Copy prompt" className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  disabled
                  className="outline-hidden bg-transparent border-none cursor-not-allowed opacity-50"
                  title="Download unavailable"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 32 32" fill="#ffffff" aria-hidden="true">
                    <path d="M26 24v4H6v-4H4v4a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-4zM15 3v17.17l-4.59-4.58L9 17l7 7 7-7-1.41-1.41L17 20.17V3z" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {priority ? (
              <img
                className="w-full h-full object-cover"
                src={optimizedImageUrl(photo)}
                srcSet={responsiveSrcSet(photo)}
                sizes={CARD_SIZES}
                alt={prompt}
                width="100%"
                height="100%"
                fetchPriority="high"
                loading="eager"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <LazyLoadImage
                className="w-full h-full object-cover"
                src={optimizedImageUrl(photo)}
                srcSet={responsiveSrcSet(photo)}
                sizes={CARD_SIZES}
                placeholderSrc={placeholderImageUrl(photo)}
                alt={prompt}
                effect="blur"
                width="100%"
                height="100%"
                threshold={300}
                onError={() => setImgFailed(true)}
              />
            )}
            <button
              type="button"
              data-open-image
              onClick={() => onOpen(_id)}
              className="absolute inset-0 text-white focus-visible:-outline-offset-5"
              aria-label={`View full size: ${prompt}`}
            />
            {/* Touch screens open the full-size view instead, which has the same name, copy and download. */}
            <div className="[@media(hover:none)]:hidden opacity-0 group-hover:opacity-100 [html:not([data-pointer])_&]:group-focus-within:opacity-100 flex transition-opacity absolute top-0 left-0 right-0 bg-[#10131f] m-2 p-3 rounded-md justify-between items-center gap-2">
              <p className="text-white text-[13px] truncate">{name}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyPrompt(prompt)}
                  className="bg-transparent border-none text-white rounded-[4px] cursor-pointer"
                  title="Copy prompt"
                >
                  <img src="/copy.svg" alt="Copy prompt" className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => downloadImage(_id, photo)}
                  className="bg-transparent border-none text-white rounded-[4px] cursor-pointer"
                  title="Download image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 32 32" fill="#ffffff" aria-hidden="true">
                    <path d="M26 24v4H6v-4H4v4a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-4zM15 3v17.17l-4.59-4.58L9 17l7 7 7-7-1.41-1.41L17 20.17V3z" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="bg-[#10131f] p-3">
        <p className={`text-white text-[13px] line-clamp-3 ${isJson ? 'font-mono text-[12px]' : ''}`}>{prompt}</p>
      </div>
    </div>
  );
};

export default memo(Card);
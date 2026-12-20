import React from 'react';
import { IMAGE_MODELS } from '../constants';

// Scales each logo by the same factor as its StatCard size, so the three brand marks stay balanced.
const iconSize = (statIconClass = 'w-12') => Number(statIconClass.match(/w-(\d+)/)?.[1] || 12) * 1.4;

// Brands in the order they first appear in IMAGE_MODELS (OpenAI, Google, BFL), keyed by logo.
const BRAND_ORDER = [...new Set(IMAGE_MODELS.map((m) => m.iconLogo))];

// Layout steps, measured against the chip widths and the space the chips actually get (container
// queries, so a visible scrollbar can't open an in-between layout):
// ≥1264px one full-width row · ≥640px two rows inside the search bar's 700px · below that, a 560px cap
// jumps straight to three rows (3 · 2 · 3) · <448px compact chips keep three rows · <368px logos hide.
const Chip = ({ active, onClick, label, count, iconLogo, iconPx, iconScale = 1, iconScaleDesktop = iconScale }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`inline-flex items-center gap-1 @min-[448px]:gap-1.5 rounded-lg px-2 @min-[448px]:px-2.5 py-1.5 text-xs @min-[448px]:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
      active ? 'bg-[#10131f] text-white' : 'bg-white/70 text-[#10131f] hover:bg-white'
    }`}
  >
    {iconLogo && (
      <img
        src={iconLogo}
        alt=""
        aria-hidden="true"
        className={`hidden @min-[368px]:block w-[calc(var(--icon)*0.8)] h-[calc(var(--icon)*0.8)] @min-[448px]:w-(--icon) @min-[448px]:h-(--icon) scale-(--s) lg:scale-(--s-lg) ${active ? '' : 'invert'}`}
        style={{ '--icon': `${iconPx}px`, '--s': iconScale, '--s-lg': iconScaleDesktop }}
      />
    )}
    {label}
    <span aria-hidden="true">|</span>
    <span className="tabular-nums">{count.toLocaleString()}</span>
  </button>
);

const ModelFilter = ({ posts, value, onChange }) => {
  const counts = posts.reduce((acc, p) => {
    acc[p.modelId] = (acc[p.modelId] || 0) + 1;
    return acc;
  }, {});

  const models = [...IMAGE_MODELS].sort(
    (a, b) =>
      BRAND_ORDER.indexOf(a.iconLogo) - BRAND_ORDER.indexOf(b.iconLogo) ||
      (counts[b.id] || 0) - (counts[a.id] || 0),
  );

  return (
    <div className="@container">
      <div
        role="group"
        aria-label="Filter by model"
        className="mx-auto flex flex-wrap justify-center gap-1.5 @min-[448px]:gap-2 max-w-[560px] @min-[640px]:max-w-[700px] @min-[1264px]:max-w-none"
      >
        <Chip active={!value} onClick={() => onChange(null)} label="All" count={posts.length} />
        {models.map((m) => (
          <Chip
            key={m.id}
            active={value === m.id}
            onClick={() => onChange(value === m.id ? null : m.id)}
            label={m.label}
            count={counts[m.id] || 0}
            iconLogo={m.iconLogo}
            iconPx={iconSize(m.statIconClass)}
            iconScale={m.chipScale ?? m.iconScale}
            iconScaleDesktop={m.chipScaleDesktop}
          />
        ))}
      </div>
    </div>
  );
};

export default ModelFilter;

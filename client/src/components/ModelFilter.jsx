import React from 'react';
import { IMAGE_MODELS } from '../constants';

// Scales each logo by the same factor as its StatCard size, so the three brand marks stay balanced.
const iconSize = (statIconClass = 'w-12') => Number(statIconClass.match(/w-(\d+)/)?.[1] || 12) * 1.4;

// Brands in the order they first appear in IMAGE_MODELS (OpenAI, Google, BFL), keyed by logo.
const BRAND_ORDER = [...new Set(IMAGE_MODELS.map((m) => m.iconLogo))];

// Layout steps, measured against the chip widths:
// ≥1344px one full-width row · below that, wrap inside the search bar's 700px (two rows, then three)
// · <470px compact chips keep three rows · <390px logos hide so three rows still fit.
const Chip = ({ active, onClick, label, count, iconLogo, iconPx }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`inline-flex items-center gap-1 min-[470px]:gap-2 rounded-lg px-2 min-[470px]:px-3 py-1.5 text-xs min-[470px]:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
      active ? 'bg-[#10131f] text-white' : 'bg-white/70 text-[#10131f] hover:bg-white'
    }`}
  >
    {iconLogo && (
      <img
        src={iconLogo}
        alt=""
        aria-hidden="true"
        className={`hidden min-[390px]:block w-[calc(var(--icon)*0.8)] h-[calc(var(--icon)*0.8)] min-[470px]:w-(--icon) min-[470px]:h-(--icon) ${active ? '' : 'invert'}`}
        style={{ '--icon': `${iconPx}px` }}
      />
    )}
    {label}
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
    <div
      role="group"
      aria-label="Filter by model"
      className="mx-auto flex flex-wrap justify-center gap-1.5 min-[470px]:gap-2 max-w-[700px] min-[1344px]:max-w-none"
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
        />
      ))}
    </div>
  );
};

export default ModelFilter;

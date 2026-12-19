import React from 'react';
import { IMAGE_MODELS } from '../constants';

// Scales each logo by the same factor as its StatCard size, so the three brand marks stay balanced.
const iconSize = (statIconClass = 'w-12') => Number(statIconClass.match(/w-(\d+)/)?.[1] || 12) * 1.4;

const Chip = ({ active, dimmed, onClick, label, count, iconLogo, iconPx }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
      active ? 'bg-[#10131f] text-white' : 'bg-white/70 text-[#10131f] hover:bg-white'
    } ${dimmed && !active ? 'opacity-50' : ''}`}
  >
    {iconLogo && (
      <img
        src={iconLogo}
        alt=""
        aria-hidden="true"
        className={active ? '' : 'invert'}
        style={{ width: iconPx, height: iconPx }}
      />
    )}
    {label}
    <span className="tabular-nums opacity-60">{count.toLocaleString()}</span>
  </button>
);

const ModelFilter = ({ posts, value, onChange }) => {
  const counts = posts.reduce((acc, p) => {
    acc[p.modelId] = (acc[p.modelId] || 0) + 1;
    return acc;
  }, {});

  return (
    <div
      role="group"
      aria-label="Filter by model"
      className="flex gap-2 overflow-x-auto md:flex-wrap md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <Chip active={!value} onClick={() => onChange(null)} label="All" count={posts.length} />
      {IMAGE_MODELS.map((m) => (
        <Chip
          key={m.id}
          active={value === m.id}
          dimmed={!counts[m.id]}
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

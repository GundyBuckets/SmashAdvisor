// src/components/CharacterTile.tsx
import React, { useState } from 'react';
import type { RosterEntry } from '../data/roster.js';

interface CharacterTileProps {
  entry: RosterEntry;
  isPlayer: boolean;
  isOpponent: boolean;
  onSelect: () => void;
}

export const CharacterTile: React.FC<CharacterTileProps> = ({
  entry,
  isPlayer,
  isOpponent,
  onSelect,
}) => {
  const [imgError, setImgError] = useState(false);

  const initials = entry.name
    .split(/[\s/&]+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const borderStyle = isPlayer
    ? 'border-blue-500 bg-blue-950/40 ring-1 ring-blue-500/50'
    : isOpponent
      ? 'border-rose-500 bg-rose-950/40 ring-1 ring-rose-500/50'
      : 'border-slate-800 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-800/80';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border min-h-18 min-w-11 transition-colors cursor-pointer ${borderStyle}`}
    >
      {!imgError ? (
        <img
          src={entry.iconPath}
          alt={`${entry.name} stock icon`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-10 h-10 object-contain select-none pointer-events-none"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
          {initials}
        </div>
      )}
      <span className="text-[11px] font-medium text-slate-200 text-center leading-tight line-clamp-1 w-full">
        {entry.name}
      </span>
    </button>
  );
};
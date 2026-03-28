/**
 * HookCard.jsx
 * Single hook card with type badge, spoken text, visual direction, and select button.
 */
import React from 'react';
import { Zap } from 'lucide-react';

const TYPE_CONFIG = {
  Pain: { color: 'bg-red-900/60 text-red-300 border-red-700/50', dot: 'bg-red-400' },
  Curiosity: { color: 'bg-orange-900/60 text-orange-300 border-orange-700/50', dot: 'bg-orange-400' },
  Controversy: { color: 'bg-yellow-900/60 text-yellow-300 border-yellow-700/50', dot: 'bg-yellow-400' },
  Relatability: { color: 'bg-purple-900/60 text-purple-300 border-purple-700/50', dot: 'bg-purple-400' },
  POV: { color: 'bg-purple-900/60 text-purple-300 border-purple-700/50', dot: 'bg-purple-400' },
  Result: { color: 'bg-green-900/60 text-green-300 border-green-700/50', dot: 'bg-green-400' },
  Question: { color: 'bg-blue-900/60 text-blue-300 border-blue-700/50', dot: 'bg-blue-400' },
};

function getTypeConfig(type) {
  if (!type) return TYPE_CONFIG['Question'];
  const key = Object.keys(TYPE_CONFIG).find(k => type.toLowerCase().includes(k.toLowerCase()));
  return TYPE_CONFIG[key] || TYPE_CONFIG['Question'];
}

export default function HookCard({ hook, index, onUse, isSelected }) {
  const config = getTypeConfig(hook.type);

  return (
    <div
      className={`
        relative bg-slate-800 rounded-xl border transition-all duration-200 p-5 space-y-3 card-hover
        ${isSelected
          ? 'border-purple-500 shadow-lg shadow-purple-900/40 ring-1 ring-purple-500/50'
          : 'border-slate-700 hover:border-slate-600'
        }
      `}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
          Selected
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-slate-500 text-xs font-mono">#{String(index + 1).padStart(2, '0')}</span>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.color}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
          {hook.type}
        </span>
        {hook.typeVariant && (
          <span className="text-slate-500 text-xs">{hook.typeVariant}</span>
        )}
      </div>

      {/* Spoken hook */}
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-medium">Spoken</p>
        <p className="text-slate-100 font-semibold text-lg leading-snug">
          "{hook.spoken}"
        </p>
      </div>

      {/* Visual direction */}
      {hook.visual && (
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-medium">Visual</p>
          <p className="text-slate-400 text-sm italic">[{hook.visual}]</p>
        </div>
      )}

      {/* Why it works */}
      {hook.whyItWorks && (
        <div className="bg-slate-900/60 rounded-lg p-3">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-medium flex items-center gap-1">
            <Zap size={10} /> Why it works
          </p>
          <p className="text-slate-300 text-sm">{hook.whyItWorks}</p>
        </div>
      )}

      {/* Use button */}
      <button
        onClick={() => onUse(hook)}
        className={`
          w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 mt-1
          ${isSelected
            ? 'bg-purple-700 text-white hover:bg-purple-600'
            : 'bg-slate-700 text-slate-200 hover:bg-red-700 hover:text-white'
          }
        `}
      >
        {isSelected ? '✓ This Hook Selected' : 'Use This Hook →'}
      </button>
    </div>
  );
}

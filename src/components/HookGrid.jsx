/**
 * HookGrid.jsx — Screen 2
 * Displays all 10 generated hooks in a responsive grid.
 */
import React from 'react';
import HookCard from './HookCard';
import { RefreshCw } from 'lucide-react';

export default function HookGrid({ hooks, selectedHook, onSelect, onRegenerate, isLoading }) {
  if (!hooks || hooks.length === 0) return null;

  return (
    <div className="space-y-6 fade-in-up">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">
            🎣 10 Hooks Generated
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Select the hook that best matches your brand voice — it'll power all your scripts
          </p>
        </div>
        <button
          onClick={onRegenerate}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 
            text-slate-300 rounded-xl text-sm font-medium transition-all disabled:opacity-50 
            disabled:cursor-not-allowed whitespace-nowrap"
        >
          <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
          Regenerate
        </button>
      </div>

      {/* Hook type legend */}
      <div className="flex flex-wrap gap-2">
        {['Pain', 'Curiosity', 'Controversy', 'POV', 'Result', 'Question'].map(type => {
          const colors = {
            Pain: 'bg-red-900/40 text-red-300 border-red-800/40',
            Curiosity: 'bg-orange-900/40 text-orange-300 border-orange-800/40',
            Controversy: 'bg-yellow-900/40 text-yellow-300 border-yellow-800/40',
            POV: 'bg-purple-900/40 text-purple-300 border-purple-800/40',
            Result: 'bg-green-900/40 text-green-300 border-green-800/40',
            Question: 'bg-blue-900/40 text-blue-300 border-blue-800/40',
          };
          return (
            <span key={type} className={`text-xs px-2.5 py-1 rounded-full border ${colors[type]}`}>
              {type}
            </span>
          );
        })}
      </div>

      {/* Hook grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hooks.map((hook, i) => (
          <HookCard
            key={hook.id ?? i}
            hook={hook}
            index={i}
            onUse={onSelect}
            isSelected={selectedHook && (selectedHook.id === hook.id || selectedHook.spoken === hook.spoken)}
          />
        ))}
      </div>

      {selectedHook && (
        <div className="bg-gradient-to-r from-purple-950/50 to-slate-800/50 border border-purple-700/50 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400 mb-1">Selected hook</p>
            <p className="text-slate-100 font-semibold">"{selectedHook.spoken}"</p>
          </div>
          <div className="text-2xl">✓</div>
        </div>
      )}
    </div>
  );
}

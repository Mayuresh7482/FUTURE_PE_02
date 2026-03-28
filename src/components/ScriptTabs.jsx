/**
 * ScriptTabs.jsx — Screen 3
 * Tabbed viewer for 5 different UGC script types.
 */
import React, { useState, useEffect } from 'react';
import ScriptTable from './ScriptTable';
import LoadingSkeleton from './LoadingSkeleton';
import { Copy, RefreshCw, Check } from 'lucide-react';

const TABS = [
  { id: 'pain-solution', label: 'Pain → Solution', emoji: '🔥', duration: '30s' },
  { id: 'before-after', label: 'Before / After', emoji: '🔄', duration: '35s' },
  { id: 'pov-relatable', label: 'POV Relatable', emoji: '📱', duration: '30s' },
  { id: 'testimonial', label: 'Talking Head', emoji: '🎤', duration: '45s' },
  { id: 'platform-adapter', label: 'Platform Adapter', emoji: '🌐', duration: 'Multi' },
];

function CopyButton({ text, label = 'Copy Script' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 
        text-slate-300 rounded-lg text-sm font-medium transition-all"
    >
      {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

function scriptToText(script) {
  if (!script) return '';
  if (script.platforms) {
    return script.platforms.map(p =>
      `=== ${p.platform} (${p.duration}) ===\n` +
      p.rows.map(r => `[${r.timestamp}] ${r.spoken}\nVISUAL: ${r.visual}`).join('\n\n') +
      (p.audioNote ? `\n\nAudio Note: ${p.audioNote}` : '')
    ).join('\n\n---\n\n');
  }
  return (script.rows || [])
    .map(r => `[${r.timestamp}] ${r.spoken}\nVISUAL: [${r.visual}]`)
    .join('\n\n') + (script.notes ? `\n\nNotes: ${script.notes}` : '');
}

export default function ScriptTabs({ scripts, loadingStates, errors, onGenerate }) {
  const [activeTab, setActiveTab] = useState('pain-solution');

  // Auto-generate the first tab on mount
  useEffect(() => {
    if (!scripts['pain-solution'] && !loadingStates['pain-solution']) {
      onGenerate('pain-solution');
    }
  }, []);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (!scripts[tabId] && !loadingStates[tabId]) {
      onGenerate(tabId);
    }
  };

  const currentScript = scripts[activeTab];
  const isLoading = loadingStates[activeTab];
  const error = errors[activeTab];

  return (
    <div className="space-y-6 fade-in-up">
      <div>
        <h2 className="text-xl font-bold text-slate-100">🎬 Script Generator</h2>
        <p className="text-slate-400 text-sm mt-1">
          5 different script formats — each tab generates on first click
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`
              relative flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium 
              transition-all duration-200 whitespace-nowrap flex-shrink-0
              ${activeTab === tab.id
                ? 'bg-slate-700 text-slate-100 shadow-inner'
                : 'bg-slate-800/50 text-slate-400 hover:text-slate-300 hover:bg-slate-800'
              }
            `}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-md font-mono ${
              activeTab === tab.id ? 'bg-red-900/60 text-red-300' : 'bg-slate-700/60 text-slate-500'
            }`}>{tab.duration}</span>
            {scripts[tab.id] && (
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full absolute top-2 right-2" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-5 min-h-64">
        {isLoading && <LoadingSkeleton type="script" />}

        {error && !isLoading && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="text-4xl">⚠️</div>
            <div>
              <p className="text-slate-300 font-medium">Generation failed</p>
              <p className="text-slate-500 text-sm mt-1">{error}</p>
            </div>
            <button
              onClick={() => onGenerate(activeTab)}
              className="flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-all"
            >
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        )}

        {!isLoading && !error && !currentScript && (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <div className="text-4xl">{TABS.find(t => t.id === activeTab)?.emoji}</div>
            <div>
              <p className="text-slate-300 font-medium">
                {TABS.find(t => t.id === activeTab)?.label} Script
              </p>
              <p className="text-slate-500 text-sm mt-1">Click to generate this script format</p>
            </div>
            <button
              onClick={() => onGenerate(activeTab)}
              className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-sm font-semibold transition-all"
            >
              <span>Generate Script</span>
            </button>
          </div>
        )}

        {!isLoading && !error && currentScript && (
          <div className="space-y-4 fade-in-up">
            {/* Platform adapter has multiple platform sections */}
            {currentScript.platforms ? (
              <div className="space-y-6">
                {currentScript.platforms.map((platform, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-slate-200">{platform.platform}</h3>
                      <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-md font-mono">
                        {platform.duration}
                      </span>
                    </div>
                    {platform.audioNote && (
                      <p className="text-xs text-amber-400/80 italic">🎵 Audio note: {platform.audioNote}</p>
                    )}
                    <ScriptTable rows={platform.rows} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-md font-mono">
                    {currentScript.duration}
                  </span>
                  <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-md">
                    {currentScript.platform}
                  </span>
                </div>
                <ScriptTable rows={currentScript.rows} />
                {currentScript.notes && (
                  <div className="bg-slate-900/50 rounded-lg p-3 mt-2">
                    <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wider">Creator Notes</p>
                    <p className="text-slate-400 text-sm">{currentScript.notes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Actions row */}
            <div className="flex gap-3 flex-wrap pt-2 border-t border-slate-700/50">
              <CopyButton text={scriptToText(currentScript)} label="Copy Script" />
              <button
                onClick={() => onGenerate(activeTab)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 
                  text-slate-300 rounded-lg text-sm font-medium transition-all"
              >
                <RefreshCw size={14} /> Regenerate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

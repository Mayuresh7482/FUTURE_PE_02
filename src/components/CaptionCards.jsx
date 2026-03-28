/**
 * CaptionCards.jsx — Screen 4
 * Three caption variations with copy buttons and export functionality.
 */
import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';

const VARIATION_COLORS = {
  'Emotional Storytelling': 'border-purple-700/50 bg-gradient-to-br from-purple-950/30 to-slate-800/60',
  'Direct Benefit-Led': 'border-red-700/50 bg-gradient-to-br from-red-950/30 to-slate-800/60',
  'Social Proof Community': 'border-green-700/50 bg-gradient-to-br from-green-950/30 to-slate-800/60',
};

const VARIATION_ICONS = {
  'Emotional Storytelling': '💜',
  'Direct Benefit-Led': '🎯',
  'Social Proof Community': '🌟',
};

function CopyButton({ text, label, small }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 transition-all font-medium rounded-lg
        ${small
          ? 'px-3 py-1.5 text-xs bg-slate-700/80 hover:bg-slate-600 text-slate-300'
          : 'px-4 py-2 text-sm bg-slate-700 hover:bg-slate-600 text-slate-300'
        }`}
    >
      {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

function buildCaptionText(cap) {
  return [
    cap.hookLine,
    '',
    cap.body,
    '',
    cap.ctaLine,
    '',
    (cap.hashtags || []).join(' '),
  ].join('\n');
}

function buildExportText(captions, formData) {
  const header = `UGC AD CONTENT PACK
Product: ${formData?.productName || ''} by ${formData?.brandName || ''}
Platform: ${formData?.platform || ''} | Price: ₹${formData?.price || ''}
Generated: ${new Date().toLocaleDateString('en-IN')}
${'='.repeat(50)}

`;
  return header + captions.map((cap, i) =>
    `--- CAPTION ${i + 1}: ${cap.variation} ---\n\n${buildCaptionText(cap)}`
  ).join('\n\n' + '='.repeat(50) + '\n\n');
}

export default function CaptionCards({ captions, formData, scripts, hooks }) {
  const [allHashtagsCopied, setAllHashtagsCopied] = useState(false);

  const allHashtags = [...new Set(captions.flatMap(c => c.hashtags || []))].join(' ');

  const handleCopyAllHashtags = async () => {
    await navigator.clipboard.writeText(allHashtags);
    setAllHashtagsCopied(true);
    setTimeout(() => setAllHashtagsCopied(false), 2000);
  };

  const handleExport = () => {
    const hooksSection = hooks?.length
      ? `HOOKS\n${'='.repeat(50)}\n\n` + hooks.slice(0, 5).map((h, i) =>
          `Hook ${i + 1} [${h.type}]\nSpoken: "${h.spoken}"\nVisual: [${h.visual}]`
        ).join('\n\n') + '\n\n'
      : '';

    const scriptSection = scripts && Object.keys(scripts).length
      ? `SCRIPTS\n${'='.repeat(50)}\n\n` + Object.entries(scripts).map(([type, script]) => {
          if (!script) return '';
          const label = type.replace(/-/g, ' ').toUpperCase();
          if (script.platforms) {
            return `--- ${label} ---\n` + script.platforms.map(p =>
              `\n${p.platform} (${p.duration})\n` +
              p.rows.map(r => `[${r.timestamp}] ${r.spoken}\nVISUAL: [${r.visual}]`).join('\n')
            ).join('\n');
          }
          return `--- ${label} (${script.duration}) ---\n` +
            (script.rows || []).map(r => `[${r.timestamp}] ${r.spoken}\nVISUAL: [${r.visual}]`).join('\n');
        }).filter(Boolean).join('\n\n') + '\n\n'
      : '';

    const captionsSection = buildExportText(captions, formData);

    const fullExport = hooksSection + scriptSection + captionsSection;

    const blob = new Blob([fullExport], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `UGC-Pack-${(formData?.brandName || 'brand').replace(/\s/g, '-')}-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!captions || captions.length === 0) return null;

  return (
    <div className="space-y-6 fade-in-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-slate-100">✍️ Caption Generator</h2>
          <p className="text-slate-400 text-sm mt-1">3 variations — pick your tone for every post</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={handleCopyAllHashtags}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 
              text-slate-300 rounded-xl text-sm font-medium transition-all"
          >
            {allHashtagsCopied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            {allHashtagsCopied ? 'Copied!' : 'Copy All Hashtags'}
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-600 
              text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-red-900/40"
          >
            <Download size={14} />
            Export Full Pack
          </button>
        </div>
      </div>

      {/* Caption cards */}
      <div className="space-y-4">
        {captions.map((cap, i) => {
          const colorClass = VARIATION_COLORS[cap.variation] || 'border-slate-700 bg-slate-800/60';
          const icon = VARIATION_ICONS[cap.variation] || '📝';

          return (
            <div
              key={i}
              className={`rounded-2xl border p-5 space-y-4 transition-all duration-200 card-hover ${colorClass}`}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{icon}</span>
                  <span className="font-semibold text-slate-200 text-sm">{cap.variation}</span>
                </div>
                <CopyButton text={buildCaptionText(cap)} label="Copy Caption" small />
              </div>

              {/* Hook line */}
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Hook Line (visible before "more")</p>
                <p className="text-slate-100 font-semibold text-base">{cap.hookLine}</p>
              </div>

              {/* Body */}
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Caption Body</p>
                <p className="text-slate-300 text-sm whitespace-pre-line leading-relaxed">{cap.body}</p>
              </div>

              {/* CTA line */}
              <div className="flex items-start gap-2">
                <span className="text-xs bg-red-900/60 text-red-300 border border-red-800/40 px-2 py-0.5 rounded-md font-medium whitespace-nowrap mt-0.5">CTA</span>
                <p className="text-slate-200 text-sm font-medium">{cap.ctaLine}</p>
              </div>

              {/* Hashtags */}
              {cap.hashtags && cap.hashtags.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Hashtags ({cap.hashtags.length})</p>
                  <div className="flex flex-wrap gap-1.5">
                    {cap.hashtags.map((tag, j) => (
                      <span
                        key={j}
                        className="text-xs bg-slate-900/60 text-slate-400 border border-slate-700/60 
                          rounded-full px-2.5 py-1 font-mono hover:text-slate-300 transition-colors cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-red-950/40 to-purple-950/40 border border-red-900/30 rounded-2xl p-6 text-center space-y-3">
        <p className="text-2xl">🎉</p>
        <h3 className="font-bold text-slate-100">Your Full UGC Content Pack is Ready!</h3>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          10 hooks, 5 script formats, and 3 captions — all tailored to your brand.
          Export everything as a .txt file to share with creators or agencies.
        </p>
        <button
          onClick={handleExport}
          className="mx-auto flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 
            text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-red-900/40"
        >
          <Download size={16} />
          Download Full Content Pack (.txt)
        </button>
      </div>
    </div>
  );
}

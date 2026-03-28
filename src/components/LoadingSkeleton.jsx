/**
 * LoadingSkeleton.jsx
 * Animated skeleton placeholders for hooks, scripts, and captions.
 */
import React from 'react';

function SkeletonBlock({ className }) {
  return <div className={`shimmer rounded-lg ${className}`} />;
}

function HookSkeleton() {
  return (
    <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 space-y-3">
      <div className="flex items-center gap-3">
        <SkeletonBlock className="w-20 h-5 rounded-full" />
        <SkeletonBlock className="w-32 h-4" />
      </div>
      <SkeletonBlock className="w-full h-6" />
      <SkeletonBlock className="w-4/5 h-4" />
      <SkeletonBlock className="w-3/5 h-4" />
      <SkeletonBlock className="w-full h-9 rounded-lg mt-2" />
    </div>
  );
}

function ScriptSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="grid grid-cols-4 gap-3">
          <SkeletonBlock className="h-12 col-span-1" />
          <SkeletonBlock className="h-12 col-span-2" />
          <SkeletonBlock className="h-12 col-span-1" />
        </div>
      ))}
    </div>
  );
}

function CaptionSkeleton() {
  return (
    <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 space-y-3">
      <SkeletonBlock className="w-40 h-5 rounded-full" />
      <SkeletonBlock className="w-full h-5" />
      <SkeletonBlock className="w-full h-4" />
      <SkeletonBlock className="w-full h-4" />
      <SkeletonBlock className="w-4/5 h-4" />
      <div className="flex gap-2 flex-wrap mt-2">
        {[...Array(6)].map((_, i) => (
          <SkeletonBlock key={i} className="w-20 h-6 rounded-full" />
        ))}
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ type = 'hooks', count = 3 }) {
  const Component =
    type === 'hooks' ? HookSkeleton :
    type === 'script' ? ScriptSkeleton :
    CaptionSkeleton;

  return (
    <div className="space-y-4 fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-red-500 rounded-full"
              style={{ animation: `blink 1s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
        <span className="text-slate-400 text-sm">
          {type === 'hooks' && 'Generating 10 hooks with Claude AI...'}
          {type === 'script' && 'Writing your UGC script...'}
          {type === 'caption' && 'Crafting 3 caption variations...'}
        </span>
      </div>
      {type === 'script' ? (
        <Component />
      ) : (
        [...Array(count)].map((_, i) => <Component key={i} />)
      )}
    </div>
  );
}

/**
 * StepIndicator.jsx
 * Progress bar showing current step (1-4) at the top of the app.
 */
import React from 'react';

const STEPS = [
  { id: 1, label: 'Product Setup', icon: '📋' },
  { id: 2, label: 'Hook Generator', icon: '🎣' },
  { id: 3, label: 'Script Writer', icon: '🎬' },
  { id: 4, label: 'Captions', icon: '✍️' },
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="relative flex items-center justify-between w-full max-w-2xl mx-auto select-none">
      {/* Connector line */}
      <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-700 z-0" />
      <div
        className="absolute top-5 left-0 h-0.5 z-0 transition-all duration-700 ease-in-out step-line"
        style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
      />

      {STEPS.map((step) => {
        const isDone = currentStep > step.id;
        const isActive = currentStep === step.id;

        return (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                transition-all duration-300 border-2
                ${isDone ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-900/50' : ''}
                ${isActive ? 'bg-purple-700 border-purple-500 text-white shadow-lg shadow-purple-900/50 scale-110' : ''}
                ${!isDone && !isActive ? 'bg-slate-800 border-slate-600 text-slate-400' : ''}
              `}
            >
              {isDone ? '✓' : step.icon}
            </div>
            <span
              className={`text-xs font-medium transition-colors duration-300 hidden sm:block whitespace-nowrap
                ${isActive ? 'text-purple-300' : isDone ? 'text-red-400' : 'text-slate-500'}
              `}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

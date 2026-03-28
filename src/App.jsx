/**
 * App.jsx — Main orchestrator
 * Manages 4 screens, global state, Claude API calls, and navigation.
 */
import React, { useState, useCallback } from 'react';
import StepIndicator from './components/StepIndicator';
import ProductSetupForm from './components/ProductSetupForm';
import HookGrid from './components/HookGrid';
import ScriptTabs from './components/ScriptTabs';
import CaptionCards from './components/CaptionCards';
import LoadingSkeleton from './components/LoadingSkeleton';
import { useClaudeAPI } from './hooks/useClaudeAPI';
import { buildSystemPrompt, buildHookPrompt, buildScriptPrompt, buildCaptionPrompt } from './utils/promptBuilder';
import { RotateCcw, Clapperboard } from 'lucide-react';

export default function App() {
  // Global state
  const [currentStep, setCurrentStep] = useState(1);
  const [apiKey, setApiKey] = useState('');
  const [formData, setFormData] = useState(null);

  // Generated content
  const [hooks, setHooks] = useState([]);
  const [selectedHook, setSelectedHook] = useState(null);
  const [scripts, setScripts] = useState({});
  const [captions, setCaptions] = useState([]);

  const { callClaude, loadingStates, errors } = useClaudeAPI(apiKey);

  // ---- Step 1 → 2: Generate hooks ----
  const handleFormSubmit = useCallback(async (data) => {
    setFormData(data);
    setHooks([]);
    setSelectedHook(null);
    setScripts({});
    setCaptions([]);
    setCurrentStep(2);

    const systemPrompt = buildSystemPrompt(data);
    const userPrompt = buildHookPrompt(data);

    const result = await callClaude({
      key: 'hooks',
      systemPrompt,
      userPrompt,
    });

    if (result && Array.isArray(result)) {
      setHooks(result);
    }
  }, [callClaude]);

  // ---- Step 2 → 3: Hook selected, auto-generate first script ----
  const handleHookSelect = useCallback(async (hook) => {
    setSelectedHook(hook);
    setCurrentStep(3);
    // ScriptTabs will trigger generation for pain-solution tab on mount
  }, []);

  // ---- Regenerate hooks ----
  const handleRegenerateHooks = useCallback(async () => {
    if (!formData) return;
    setHooks([]);
    const result = await callClaude({
      key: 'hooks',
      systemPrompt: buildSystemPrompt(formData),
      userPrompt: buildHookPrompt(formData),
    });
    if (result && Array.isArray(result)) {
      setHooks(result);
      setSelectedHook(null);
    }
  }, [formData, callClaude]);

  // ---- Generate a specific script type ----
  const handleGenerateScript = useCallback(async (scriptType) => {
    if (!formData) return;
    const result = await callClaude({
      key: scriptType,
      systemPrompt: buildSystemPrompt(formData),
      userPrompt: buildScriptPrompt(formData, selectedHook, scriptType),
    });
    if (result) {
      setScripts(prev => ({ ...prev, [scriptType]: result }));
    }
  }, [formData, selectedHook, callClaude]);

  // ---- Step 3 → 4: Generate captions ----
  const handleGoToCaption = useCallback(async () => {
    setCurrentStep(4);
    if (captions.length > 0) return;
    if (!formData) return;
    const result = await callClaude({
      key: 'captions',
      systemPrompt: buildSystemPrompt(formData),
      userPrompt: buildCaptionPrompt(formData, selectedHook),
    });
    if (result && Array.isArray(result)) {
      setCaptions(result);
    }
  }, [formData, selectedHook, captions.length, callClaude]);

  // ---- Reset ----
  const handleReset = () => {
    setCurrentStep(1);
    setFormData(null);
    setHooks([]);
    setSelectedHook(null);
    setScripts({});
    setCaptions([]);
  };

  // Script loading/error passthrough for ScriptTabs
  const scriptLoadingStates = {
    'pain-solution': loadingStates['pain-solution'],
    'before-after': loadingStates['before-after'],
    'pov-relatable': loadingStates['pov-relatable'],
    'testimonial': loadingStates['testimonial'],
    'platform-adapter': loadingStates['platform-adapter'],
  };
  const scriptErrors = {
    'pain-solution': errors['pain-solution'],
    'before-after': errors['before-after'],
    'pov-relatable': errors['pov-relatable'],
    'testimonial': errors['testimonial'],
    'platform-adapter': errors['platform-adapter'],
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-red-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
              <Clapperboard size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-100 leading-none text-base sm:text-lg">
                UGC Script Generator
              </h1>
              {formData && (
                <p className="text-xs text-slate-400 mt-0.5">
                  {formData.productName}
                  <span className="mx-1.5 text-slate-600">·</span>
                  {formData.platform}
                </p>
              )}
            </div>
          </div>
          {currentStep > 1 && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 
                text-slate-400 hover:text-slate-200 rounded-lg text-xs font-medium transition-all"
            >
              <RotateCcw size={12} />
              Start Over
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* Step indicator */}
        <div className="px-2">
          <StepIndicator currentStep={currentStep} />
        </div>

        {/* ====== SCREEN 1: Product Setup ====== */}
        {currentStep === 1 && (
          <section className="max-w-2xl mx-auto">
            <div className="mb-8 text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold gradient-text">
                Generate Your UGC Content Pack
              </h2>
              <p className="text-slate-400">
                10 hooks · 5 scripts · 3 captions — powered by Claude AI
              </p>
            </div>
            <ProductSetupForm
              onSubmit={handleFormSubmit}
              apiKey={apiKey}
              onApiKeyChange={setApiKey}
            />
          </section>
        )}

        {/* ====== SCREEN 2: Hook Generator ====== */}
        {currentStep === 2 && (
          <section>
            {loadingStates['hooks'] ? (
              <LoadingSkeleton type="hooks" count={6} />
            ) : errors['hooks'] ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="text-5xl">⚠️</div>
                <div>
                  <p className="text-slate-200 font-semibold text-lg">Hook generation failed</p>
                  <p className="text-slate-400 mt-1 max-w-sm">{errors['hooks']}</p>
                </div>
                <button
                  onClick={() => handleFormSubmit(formData)}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold text-sm transition-all"
                >
                  Retry
                </button>
              </div>
            ) : (
              <HookGrid
                hooks={hooks}
                selectedHook={selectedHook}
                onSelect={handleHookSelect}
                onRegenerate={handleRegenerateHooks}
                isLoading={loadingStates['hooks']}
              />
            )}
          </section>
        )}

        {/* ====== SCREEN 3: Script Generator ====== */}
        {currentStep === 3 && (
          <section>
            {/* Selected hook reminder */}
            {selectedHook && (
              <div className="mb-6 bg-purple-950/40 border border-purple-800/40 rounded-2xl px-5 py-3 flex items-center gap-3">
                <span className="text-purple-400 text-lg">🎣</span>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Using hook</p>
                  <p className="text-slate-200 text-sm font-medium">"{selectedHook.spoken}"</p>
                </div>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="ml-auto text-xs text-slate-500 hover:text-slate-300 transition-colors whitespace-nowrap"
                >
                  Change hook →
                </button>
              </div>
            )}

            <ScriptTabs
              scripts={scripts}
              loadingStates={scriptLoadingStates}
              errors={scriptErrors}
              onGenerate={handleGenerateScript}
            />

            {/* Go to Captions button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleGoToCaption}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-purple-700 
                  hover:from-red-500 hover:to-purple-600 text-white rounded-xl font-bold text-sm 
                  transition-all shadow-lg shadow-red-900/40 hover:-translate-y-0.5"
              >
                Generate Captions →
              </button>
            </div>
          </section>
        )}

        {/* ====== SCREEN 4: Caption Generator ====== */}
        {currentStep === 4 && (
          <section>
            {loadingStates['captions'] ? (
              <LoadingSkeleton type="caption" count={3} />
            ) : errors['captions'] ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="text-5xl">⚠️</div>
                <div>
                  <p className="text-slate-200 font-semibold text-lg">Caption generation failed</p>
                  <p className="text-slate-400 mt-1 max-w-sm">{errors['captions']}</p>
                </div>
                <button
                  onClick={handleGoToCaption}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold text-sm transition-all"
                >
                  Retry
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="mb-6 text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  ← Back to Scripts
                </button>
                <CaptionCards
                  captions={captions}
                  formData={formData}
                  scripts={scripts}
                  hooks={hooks}
                />
              </>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 mt-20 py-6 text-center">
        <p className="text-slate-600 text-xs">
          UGC Ad Script Generator · Built by Mayuresh Borate · Future Interns 2026
        </p>
      </footer>
    </div>
  );
}

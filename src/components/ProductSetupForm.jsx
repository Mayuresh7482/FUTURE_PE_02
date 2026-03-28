/**
 * ProductSetupForm.jsx — Screen 1
 * Collects all product & brand inputs before generating content.
 */
import React, { useState } from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';

const CATEGORIES = ['Skincare', 'Fitness', 'Food & Beverage', 'Tech', 'Fashion', 'Health', 'Home & Living', 'Local Services', 'Other'];
const PLATFORMS = ['Instagram Reels', 'YouTube Shorts', 'Meta/Facebook Ads', 'Instagram Stories'];
const TONES = ['Gen Z Casual', 'Millennial Relatable', 'Professional Trust'];

function SelectField({ label, id, value, onChange, options, placeholder }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-slate-800 border border-slate-600 text-slate-100 rounded-xl px-4 py-3 pr-10 appearance-none focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors cursor-pointer"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
}

function InputField({ label, id, value, onChange, placeholder, type = 'text', prefix }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-4 text-slate-400 font-medium text-sm pointer-events-none">{prefix}</span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-slate-800 border border-slate-600 text-slate-100 rounded-xl px-4 py-3 
            ${prefix ? 'pl-12' : ''}
            placeholder-slate-500 focus:outline-none focus:border-purple-500 
            focus:ring-1 focus:ring-purple-500 transition-colors`}
        />
      </div>
    </div>
  );
}

function TextAreaField({ label, id, value, onChange, placeholder, rows = 2 }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full bg-slate-800 border border-slate-600 text-slate-100 rounded-xl px-4 py-3 
          placeholder-slate-500 focus:outline-none focus:border-purple-500 
          focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
      />
    </div>
  );
}

const DEFAULT_FORM = {
  productName: 'Glow Republic Vitamin C Serum',
  brandName: 'Glow Republic',
  category: 'Skincare',
  price: '499',
  keyBenefit: 'Visible glow and dark spot reduction in 14 days',
  targetAudience: 'Working women aged 22-35 in metro cities, dealing with dark spots and dull skin from screen exposure',
  platform: 'Instagram Reels',
  brandTone: 'Millennial Relatable',
};

export default function ProductSetupForm({ onSubmit, apiKey, onApiKeyChange }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [touched, setTouched] = useState({});

  const setField = (field) => (value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const requiredFields = ['productName', 'brandName', 'price', 'keyBenefit', 'targetAudience'];
  const isValid = requiredFields.every(f => form[f]?.trim()) && apiKey?.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      setTouched(Object.fromEntries(requiredFields.map(f => [f, true])));
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 fade-in-up">
      {/* API Key Section */}
      <div className="bg-gradient-to-r from-slate-800/80 to-slate-800/40 border border-purple-800/50 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-900/60 rounded-lg flex items-center justify-center">
            🔑
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">Claude API Key</h3>
            <p className="text-xs text-slate-400">Required to generate content. Never stored.</p>
          </div>
        </div>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => onApiKeyChange(e.target.value)}
          placeholder="sk-ant-api03-..."
          className="w-full bg-slate-900/70 border border-slate-600 text-slate-100 rounded-xl px-4 py-3 
            placeholder-slate-600 focus:outline-none focus:border-purple-500 
            focus:ring-1 focus:ring-purple-500 transition-colors font-mono text-sm"
        />
        {!apiKey?.trim() && (
          <p className="text-xs text-amber-400/80 flex items-center gap-1.5">
            ⚠️ Enter your Anthropic API key to get started. Get one at console.anthropic.com
          </p>
        )}

        {/* Recruiter-friendly note */}
        <div className="bg-slate-900/60 border border-slate-700/60 rounded-xl p-4 flex items-start gap-3">
          <span className="text-base mt-0.5 flex-shrink-0">💡</span>
          <p className="text-xs text-slate-400 leading-relaxed">
            <span className="text-slate-300 font-semibold">Enter your own Anthropic API key</span> to test live generation,
            or view the{' '}
            <a
              href="https://github.com/MayureshBorate/FUTURE_PE_02/tree/main/outputs/glow-republic-serum"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors"
            >
              pre-generated sample outputs on GitHub
            </a>
            {' '}— full hooks, scripts &amp; captions for Glow Republic Serum.
            <span className="block mt-1 text-slate-500 italic">
              API key not provided here for security &amp; billing reasons.
            </span>
          </p>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-700/60">
          <span className="text-lg">📦</span>
          <h3 className="font-semibold text-slate-200">Product Information</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="Product Name *"
            id="productName"
            value={form.productName}
            onChange={setField('productName')}
            placeholder="e.g., Vitamin C Face Serum"
          />
          <InputField
            label="Brand Name *"
            id="brandName"
            value={form.brandName}
            onChange={setField('brandName')}
            placeholder="e.g., Glow Republic"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label="Category"
            id="category"
            value={form.category}
            onChange={setField('category')}
            options={CATEGORIES}
          />
          <InputField
            label="Price (INR) *"
            id="price"
            type="number"
            value={form.price}
            onChange={setField('price')}
            placeholder="499"
            prefix="₹"
          />
        </div>

        <TextAreaField
          label="Key Benefit / USP *"
          id="keyBenefit"
          value={form.keyBenefit}
          onChange={setField('keyBenefit')}
          placeholder="e.g., Visible glow and dark spot reduction in 14 days"
          rows={2}
        />

        <TextAreaField
          label="Target Audience *"
          id="targetAudience"
          value={form.targetAudience}
          onChange={setField('targetAudience')}
          placeholder="e.g., Working women aged 22-35 in Indian metro cities dealing with dull skin from screen exposure"
          rows={2}
        />
      </div>

      {/* Platform & Tone */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-700/60">
          <span className="text-lg">🎯</span>
          <h3 className="font-semibold text-slate-200">Platform & Brand Voice</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label="Primary Platform"
            id="platform"
            value={form.platform}
            onChange={setField('platform')}
            options={PLATFORMS}
          />
          <SelectField
            label="Brand Tone"
            id="brandTone"
            value={form.brandTone}
            onChange={setField('brandTone')}
            options={TONES}
          />
        </div>
      </div>

      {/* Preview card */}
      {form.productName && form.brandName && (
        <div className="bg-gradient-to-r from-red-950/30 to-purple-950/30 border border-red-900/30 rounded-2xl p-5">
          <p className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-medium">Content Pack Preview</p>
          <p className="text-slate-200">
            <span className="text-red-400 font-semibold">{form.productName}</span>
            {' '}by{' '}
            <span className="text-purple-400 font-semibold">{form.brandName}</span>
            {form.price && <span className="text-slate-400"> · ₹{form.price}</span>}
            {form.platform && <span className="text-slate-400"> · {form.platform}</span>}
          </p>
          <p className="text-sm text-slate-400 mt-1">
            {form.keyBenefit
              ? `Targeting: ${form.targetAudience?.slice(0, 80)}${form.targetAudience?.length > 80 ? '...' : ''}`
              : 'Fill in all fields to preview'}
          </p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={!isValid}
        className={`
          w-full py-4 rounded-xl font-bold text-base tracking-wide transition-all duration-200
          flex items-center justify-center gap-3
          ${isValid
            ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/40 hover:shadow-red-800/60 hover:-translate-y-0.5 active:translate-y-0 glow-red'
            : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }
        `}
      >
        <Sparkles size={20} />
        Generate Full Content Pack
      </button>
    </form>
  );
}

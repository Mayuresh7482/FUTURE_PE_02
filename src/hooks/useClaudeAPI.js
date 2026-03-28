/**
 * useClaudeAPI.js
 * Custom hook that encapsulates all Claude API fetch + error handling logic.
 */
import { useState, useCallback } from 'react';

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';
const MAX_TOKENS = 1500;

function parseJSON(text) {
  // Attempt 1: direct parse
  try {
    return JSON.parse(text);
  } catch {}

  // Attempt 2: extract JSON from fenced code blocks
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) {
    try {
      return JSON.parse(fenceMatch[1].trim());
    } catch {}
  }

  // Attempt 3: find first [ or { to last ] or }
  const arrMatch = text.match(/(\[[\s\S]*\])/);
  if (arrMatch) {
    try {
      return JSON.parse(arrMatch[1]);
    } catch {}
  }
  const objMatch = text.match(/(\{[\s\S]*\})/);
  if (objMatch) {
    try {
      return JSON.parse(objMatch[1]);
    } catch {}
  }

  throw new Error('Unable to parse Claude response as JSON');
}

export function useClaudeAPI(apiKey) {
  const [loadingStates, setLoadingStates] = useState({});
  const [errors, setErrors] = useState({});

  const callClaude = useCallback(
    async ({ key, systemPrompt, userPrompt }) => {
      if (!apiKey || apiKey.trim() === '') {
        setErrors(prev => ({ ...prev, [key]: 'API key is missing. Please enter your Claude API key.' }));
        return null;
      }

      setLoadingStates(prev => ({ ...prev, [key]: true }));
      setErrors(prev => ({ ...prev, [key]: null }));

      try {
        const response = await fetch(CLAUDE_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey.trim(),
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: MODEL,
            max_tokens: MAX_TOKENS,
            system: systemPrompt,
            messages: [{ role: 'user', content: userPrompt }],
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          const msg = errData?.error?.message || `API error ${response.status}`;
          throw new Error(msg);
        }

        const data = await response.json();
        const rawText = data?.content?.[0]?.text ?? '';
        const parsed = parseJSON(rawText);
        return parsed;
      } catch (err) {
        const message = err.message || 'An unknown error occurred.';
        setErrors(prev => ({ ...prev, [key]: message }));
        return null;
      } finally {
        setLoadingStates(prev => ({ ...prev, [key]: false }));
      }
    },
    [apiKey]
  );

  const clearError = useCallback((key) => {
    setErrors(prev => ({ ...prev, [key]: null }));
  }, []);

  return { callClaude, loadingStates, errors, clearError };
}

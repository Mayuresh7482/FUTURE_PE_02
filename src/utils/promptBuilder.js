/**
 * promptBuilder.js
 * Pure functions that assemble Claude API prompts from formData.
 * Based on the UGC Ad Framework PRD.
 */

export function buildSystemPrompt(formData) {
  return `You are an expert UGC ad scriptwriter with 5+ years writing high-converting short-form video scripts for D2C brands in India. You have written scripts generating millions of views and 5-8% CTRs on Meta Ads.

Your scripts:
- Sound like a REAL person talking, NOT a brand announcement
- Use casual, conversational language (the way someone texts a friend)
- Never use corporate buzzwords (innovative, revolutionary, game-changer)
- Lead with EMOTION, not product specs
- Follow the proven HOOK -> BRIDGE -> CTA structure
- Are written as speaking scripts with [visual direction] in brackets

Product context:
- Product name: ${formData.productName}
- Category: ${formData.category}
- Price: Rs ${formData.price}
- Key benefit: ${formData.keyBenefit}
- Target audience: ${formData.targetAudience}
- Platform: ${formData.platform}
- Tone: ${formData.brandTone}
- Brand name: ${formData.brandName}

Never write scripts that sound like TV commercials. Always write as if a real customer is sharing an honest experience.`;
}

export function buildHookPrompt(formData) {
  return `Generate exactly 10 unique hooks for a UGC ad for ${formData.productName} by ${formData.brandName}.

Product: ${formData.keyBenefit} — ${formData.category} product at Rs ${formData.price}
Target viewer: ${formData.targetAudience}
Platform: ${formData.platform}

Cover all 6 hook types with these exactly:
1. Pain Hook - Variation A
2. Pain Hook - Variation B
3. Curiosity Hook - Variation A
4. Curiosity Hook - Variation B
5. Controversy / Pattern Interrupt Hook
6. Relatability / POV Hook - Variation A
7. Relatability / POV Hook - Variation B
8. Result Hook - Variation A
9. Result Hook - Variation B
10. Question Hook

Rules for every hook:
- Max 10 words for spoken hook
- Must make someone PAUSE while scrolling
- Must NOT mention the product name in the hook text
- Must feel like something a real person would say

Return ONLY a valid JSON array. No explanation, no markdown, no code blocks. Raw JSON only.

Format:
[
  {
    "id": 1,
    "type": "Pain",
    "typeVariant": "Variation A",
    "spoken": "...",
    "visual": "...",
    "whyItWorks": "..."
  },
  ...
]`;
}

export function buildScriptPrompt(formData, selectedHook, scriptType) {
  const hook = selectedHook ? `"${selectedHook.spoken}"` : `a strong ${formData.category} hook`;

  const scripts = {
    'pain-solution': `Write a complete 30-second UGC ad script for ${formData.productName} using the Pain -> Solution -> CTA framework.

Use this hook: ${hook}

Script must include these exact sections:
- HOOK (0-3 sec): The hook line + visual direction
- PROBLEM AMPLIFY (3-8 sec): Deepen the pain without being dramatic
- DISCOVERY (8-15 sec): How they found the product — casual, accidental
- PROOF (15-22 sec): Specific result with exact timeframe and detail
- CTA (22-30 sec): One clear action + urgency trigger

Rules:
- Write as first-person narration (I, my, me)
- Include timestamps for each section
- Add [VISUAL DIRECTION] in brackets throughout
- Product name mentioned MAX 2 times
- One specific result number must appear (e.g., "14 days", "3 weeks")
- End CTA with a soft close, never "BUY NOW BEFORE IT'S TOO LATE"

Audience: ${formData.targetAudience}. Platform: ${formData.platform}. Tone: ${formData.brandTone}.

Return ONLY valid JSON. No markdown, no explanation.

Format:
{
  "scriptType": "Pain-Solution-CTA",
  "platform": "${formData.platform}",
  "duration": "30 seconds",
  "rows": [
    {"timestamp": "0-3s", "spoken": "...", "visual": "..."},
    {"timestamp": "3-8s", "spoken": "...", "visual": "..."},
    {"timestamp": "8-15s", "spoken": "...", "visual": "..."},
    {"timestamp": "15-22s", "spoken": "...", "visual": "..."},
    {"timestamp": "22-30s", "spoken": "...", "visual": "..."}
  ],
  "notes": "..."
}`,

    'before-after': `Write a 35-second Before/After UGC ad script for ${formData.productName}.

Use this hook: ${hook}

Structure:
- HOOK (0-3s): Spoken hook + visual
- BEFORE STATE (3-12s): Vivid description of life before — specific pain, not generic
- TURNING POINT (12-18s): The moment they discovered ${formData.productName}
- AFTER STATE (18-28s): Specific, measurable change with exact timeframe
- CTA (28-35s): Natural recommendation + product name + where to get it

Style: First-person, conversational Indian English, real person energy.
Audience: ${formData.targetAudience}. Brand: ${formData.brandName}. Tone: ${formData.brandTone}.

Return ONLY valid JSON, no markdown.

Format:
{
  "scriptType": "Before/After",
  "platform": "${formData.platform}",
  "duration": "35 seconds",
  "rows": [
    {"timestamp": "0-3s", "spoken": "...", "visual": "..."},
    {"timestamp": "3-12s", "spoken": "...", "visual": "..."},
    {"timestamp": "12-18s", "spoken": "...", "visual": "..."},
    {"timestamp": "18-28s", "spoken": "...", "visual": "..."},
    {"timestamp": "28-35s", "spoken": "...", "visual": "..."}
  ],
  "notes": "..."
}`,

    'pov-relatable': `Write a POV-style UGC script for ${formData.productName} for ${formData.platform}.

POV frame: Create a highly relatable daily scenario for: ${formData.targetAudience}

Script structure:
- 0-3s: POV text on screen + visual setting the scene
- 3-10s: Relatable monologue — the struggle (no product mention yet)
- 10-18s: "I tried this and..." — casual product intro
- 18-25s: Fast result montage description + one specific stat or timeframe
- 25-30s: CTA + product name, natural recommendation

Style rules:
- Use informal Indian English (can include: "yaar", "honestly", "no kidding", "okay so")
- No perfect sentences — real people don't speak perfectly
- Add natural pauses: "like", "honestly", "okay so"
- Must feel like filmed on a phone, not a studio

Audience: ${formData.targetAudience}. Brand vibe: ${formData.brandTone}.

Return ONLY valid JSON, no markdown.

Format:
{
  "scriptType": "POV Relatable",
  "platform": "${formData.platform}",
  "duration": "30 seconds",
  "rows": [
    {"timestamp": "0-3s", "spoken": "...", "visual": "..."},
    {"timestamp": "3-10s", "spoken": "...", "visual": "..."},
    {"timestamp": "10-18s", "spoken": "...", "visual": "..."},
    {"timestamp": "18-25s", "spoken": "...", "visual": "..."},
    {"timestamp": "25-30s", "spoken": "...", "visual": "..."}
  ],
  "notes": "..."
}`,

    'testimonial': `Write a 45-second talking-head UGC testimonial script for ${formData.productName}.

This is a TESTIMONIAL-style ad — feels like an honest review, not a scripted ad.

Structure:
- INTRO (0-5s): Creator introduces themselves casually
- CONTEXT (5-15s): Their specific situation before trying the product
- SKEPTICISM (15-22s): "I honestly didn't expect much at Rs ${formData.price}..."
- EXPERIENCE (22-35s): What happened week by week (use: "by day 7", "after 2 weeks")
- VERDICT (35-42s): Their honest overall verdict
- CTA (42-45s): Natural recommendation to friends

Rules:
- Must include ONE moment of skepticism (makes it credible)
- No superlatives: not "amazing", "incredible", "changed my life"
- Use specific language: name exact body parts, exact timeframes
- Creator persona: ${formData.targetAudience} who found ${formData.productName} organically

Return ONLY valid JSON, no markdown.

Format:
{
  "scriptType": "Talking Head Testimonial",
  "platform": "${formData.platform}",
  "duration": "45 seconds",
  "rows": [
    {"timestamp": "0-5s", "spoken": "...", "visual": "..."},
    {"timestamp": "5-15s", "spoken": "...", "visual": "..."},
    {"timestamp": "15-22s", "spoken": "...", "visual": "..."},
    {"timestamp": "22-35s", "spoken": "...", "visual": "..."},
    {"timestamp": "35-42s", "spoken": "...", "visual": "..."},
    {"timestamp": "42-45s", "spoken": "...", "visual": "..."}
  ],
  "notes": "..."
}`,

    'platform-adapter': `Take the Pain-Solution-CTA UGC script format and write THREE platform-adapted versions for ${formData.productName}.

Use this hook: ${hook}
Product: ${formData.productName} by ${formData.brandName} — Rs ${formData.price}
Key benefit: ${formData.keyBenefit}
Audience: ${formData.targetAudience}

Create adaptations for these three platforms:

1. INSTAGRAM REELS (20-25 sec): Shorten, add trending audio note, punchier hook
2. YOUTUBE SHORTS (45-60 sec): More explanation in bridge, subscribe CTA at end
3. META/FACEBOOK AD (30-45 sec): Add trust signals, include price early, softer CTA

Return ONLY valid JSON.

Format:
{
  "scriptType": "Platform Adapter",
  "platforms": [
    {
      "platform": "Instagram Reels",
      "duration": "20-25 sec",
      "rows": [
        {"timestamp": "0-2s", "spoken": "...", "visual": "..."},
        {"timestamp": "2-8s", "spoken": "...", "visual": "..."},
        {"timestamp": "8-17s", "spoken": "...", "visual": "..."},
        {"timestamp": "17-22s", "spoken": "...", "visual": "..."}
      ],
      "audioNote": "..."
    },
    {
      "platform": "YouTube Shorts",
      "duration": "45-60 sec",
      "rows": [
        {"timestamp": "0-3s", "spoken": "...", "visual": "..."},
        {"timestamp": "3-15s", "spoken": "...", "visual": "..."},
        {"timestamp": "15-35s", "spoken": "...", "visual": "..."},
        {"timestamp": "35-50s", "spoken": "...", "visual": "..."},
        {"timestamp": "50-55s", "spoken": "...", "visual": "..."}
      ],
      "audioNote": "..."
    },
    {
      "platform": "Meta/Facebook Ad",
      "duration": "30-45 sec",
      "rows": [
        {"timestamp": "0-5s", "spoken": "...", "visual": "..."},
        {"timestamp": "5-18s", "spoken": "...", "visual": "..."},
        {"timestamp": "18-32s", "spoken": "...", "visual": "..."},
        {"timestamp": "32-40s", "spoken": "...", "visual": "..."}
      ],
      "audioNote": "..."
    }
  ]
}`
  };

  return scripts[scriptType] || scripts['pain-solution'];
}

export function buildCaptionPrompt(formData, chosenHook) {
  const hookText = chosenHook ? chosenHook.spoken : `${formData.keyBenefit}`;
  return `Write 3 Instagram caption variations for a UGC ad post for ${formData.productName} by ${formData.brandName}.

Product: ${formData.category} product — ${formData.keyBenefit} — Rs ${formData.price}
Post type: Reel
Goal: Conversion + DM leads
Hook context: "${hookText}"

For each caption variation:
1. hookLine: First line visible before "more" — must stop scroll (1 punchy line)
2. body: 4-6 lines. Mix benefit, social proof, personal story, CTA
3. ctaLine: Specific action (e.g., "Link in bio. Try it for 14 days.")
4. hashtags: Array of exactly 15 hashtags — mix niche, medium, trending

Variation 1: Emotional / storytelling tone
Variation 2: Direct / benefit-led tone
Variation 3: Social proof / community tone

Use informal Indian English. Emoji usage: natural, max 5 per caption.
Brand tone: ${formData.brandTone}. Target market: India.

Return ONLY valid JSON array, no markdown.

Format:
[
  {
    "variation": "Emotional Storytelling",
    "hookLine": "...",
    "body": "...",
    "ctaLine": "...",
    "hashtags": ["#tag1", "#tag2", ...]
  },
  {
    "variation": "Direct Benefit-Led",
    "hookLine": "...",
    "body": "...",
    "ctaLine": "...",
    "hashtags": ["#tag1", "#tag2", ...]
  },
  {
    "variation": "Social Proof Community",
    "hookLine": "...",
    "body": "...",
    "ctaLine": "...",
    "hashtags": ["#tag1", "#tag2", ...]
  }
]`;
}

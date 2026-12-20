/**
 * Optional server-side clue generation handler.
 * Works as a Vercel/Node serverless function AND is reused by Vite's dev middleware.
 *
 * Environment variables (never prefixed with VITE_ so keys stay off the client):
 *   - LLM_PROVIDER: "gemini" | "openai" (auto-detected if omitted)
 *   - GEMINI_API_KEY: Google Gemini API key
 *   - GEMINI_MODEL: optional model override (default: "gemini-2.0-flash")
 *   - OPENAI_API_KEY: OpenAI API key
 *   - OPENAI_MODEL: optional model override (default: "gpt-4o-mini")
 */

export function detectProvider(env = process.env) {
  const explicit = (env.LLM_PROVIDER || '').trim().toLowerCase();
  if (explicit === 'gemini' && env.GEMINI_API_KEY) return 'gemini';
  if (explicit === 'openai' && env.OPENAI_API_KEY) return 'openai';
  if (env.GEMINI_API_KEY) return 'gemini';
  if (env.OPENAI_API_KEY) return 'openai';
  return null;
}

function buildPrompt(locations, options) {
  const schemeRules =
    options.scheme === 'limerick'
      ? 'Write a playful 5-line limerick (AABBA rhyme scheme) for each stop.'
      : options.scheme === 'abab'
        ? 'Write a crisp 4-line stanza with strict ABAB alternating rhyme for each stop.'
        : 'Write a crisp 4-line stanza with strict AABB rhyming couplets for each stop.';

  const difficultyRules =
    options.difficulty === 'easy'
      ? 'Easy difficulty: clear, friendly imagery so brand-new freshers solve each spot quickly.'
      : options.difficulty === 'tricky'
        ? 'Tricky difficulty: clever metaphor and riddle-like imagery without being unfair.'
        : 'Classic difficulty: balanced campus wordplay that feels fun and solvable.';

  const stopsList = locations
    .map(
      (loc, idx) =>
        `${idx + 1}. Location: "${loc.name}"${loc.detail ? ` (Secret detail to subtly reference: "${loc.detail}")` : ''}`
    )
    .join('\n');

  return [
    'You are writing rhyming clues for a college freshers’ campus scavenger hunt.',
    `Hunt title: "${options.title || 'Freshers Treasure Hunt'}"`,
    `Tone: ${options.tone || 'witty'}.`,
    difficultyRules,
    schemeRules,
    'Critical rules:',
    '- NEVER write the exact location name inside the clue lines (keep it a solvable riddle).',
    '- Make the rhymes accurate, natural, and rhythmic to read aloud.',
    '- Include a short, helpful 1-sentence hint for organizers who want to nudge stuck teams.',
    '- Return STRICT JSON only (no markdown fences) with this exact shape:',
    '{"clues":[{"stopNumber":1,"lines":["line 1","line 2"],"hint":"..."}]}',
    '',
    'Locations in trail order:',
    stopsList,
  ].join('\n');
}

function parseJsonPayload(rawText) {
  const cleaned = String(rawText || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

export async function generateWithAi(locations, options, env = process.env) {
  const provider = detectProvider(env);
  if (!provider) {
    throw new Error('No AI provider API key configured on the server.');
  }

  const prompt = buildPrompt(locations, options);

  if (provider === 'gemini') {
    const model = env.GEMINI_MODEL || 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini API request failed (${res.status})`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = parseJsonPayload(text);
    return { provider: 'gemini', clues: parsed.clues };
  }

  const model = env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.85,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are a witty poet crafting college scavenger hunt clues in JSON.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI API request failed (${res.status})`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  const parsed = parseJsonPayload(text);
  return { provider: 'openai', clues: parsed.clues };
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const provider = detectProvider(process.env);
    res.status(200).json({ aiAvailable: Boolean(provider), provider });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const locations = Array.isArray(body?.locations) ? body.locations : [];
    const options = body?.options || {};

    if (locations.length !== 5) {
      res.status(400).json({ error: 'Exactly 5 campus locations are required.' });
      return;
    }

    const result = await generateWithAi(locations, options, process.env);
    res.status(200).json(result);
  } catch (err) {
    res.status(503).json({
      error: err instanceof Error ? err.message : 'Unable to generate AI clues right now.',
    });
  }
}

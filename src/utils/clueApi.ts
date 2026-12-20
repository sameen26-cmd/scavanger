import type {
  CampusLocationInput,
  EngineSource,
  EngineStatus,
  GeneratedClue,
  HuntOptions,
} from '../types/hunt';
import { generateCheckInCode, generateLocalHunt, matchArchetype } from './rhymeEngine';

interface ApiClueResponse {
  stopNumber: number;
  lines: string[];
  hint?: string;
}

interface ApiGeneratePayload {
  clues: ApiClueResponse[];
  provider?: string;
}

export async function fetchEngineStatus(): Promise<EngineStatus> {
  try {
    const res = await fetch('/api/status', { method: 'GET' });
    if (!res.ok) return { aiAvailable: false, provider: null };
    const data = (await res.json()) as Partial<EngineStatus>;
    return {
      aiAvailable: Boolean(data.aiAvailable),
      provider: typeof data.provider === 'string' ? data.provider : null,
    };
  } catch {
    return { aiAvailable: false, provider: null };
  }
}

/**
 * Generates clues via the optional server-side `/api/generate` endpoint when
 * an AI provider key is configured in environment variables, and falls back
 * seamlessly to the built-in local rhyme engine.
 */
export async function generateCluesWithFallback(
  locations: CampusLocationInput[],
  options: HuntOptions,
  preferAi: boolean,
  variantOffset = 0
): Promise<{ clues: GeneratedClue[]; source: EngineSource; notice?: string }> {
  if (!preferAi) {
    return {
      clues: generateLocalHunt(locations, options, variantOffset),
      source: 'local',
    };
  }

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 14000);

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ locations, options }),
    });

    window.clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const payload = (await response.json()) as ApiGeneratePayload;
    if (!Array.isArray(payload.clues) || payload.clues.length !== locations.length) {
      throw new Error('Incomplete clue payload received from API');
    }

    const mapped: GeneratedClue[] = locations.map((loc, idx) => {
      const apiClue = payload.clues[idx];
      const archetype = matchArchetype(loc.name);
      const validLines = Array.isArray(apiClue?.lines)
        ? apiClue.lines.map((l) => String(l).trim()).filter(Boolean)
        : [];

      if (validLines.length < 2) {
        const localFallback = generateLocalHunt([loc], options, variantOffset)[0];
        return { ...localFallback, stopNumber: idx + 1 };
      }

      return {
        id: `clue-${idx + 1}-${loc.id}`,
        stopNumber: idx + 1,
        locationId: loc.id,
        locationName: loc.name.trim(),
        locationDetail: loc.detail.trim(),
        lines: validLines,
        hint:
          typeof apiClue.hint === 'string' && apiClue.hint.trim()
            ? apiClue.hint.trim()
            : `Look around a campus landmark starting with "${loc.name.trim().charAt(0).toUpperCase()}".`,
        rhymeScheme: options.scheme,
        archetypeLabel: archetype ? archetype.label : 'Custom Campus Spot',
        checkInCode: generateCheckInCode(loc.name, idx + 1),
        variantIndex: variantOffset,
        isEdited: false,
        source: 'ai',
      };
    });

    return { clues: mapped, source: 'ai' };
  } catch {
    return {
      clues: generateLocalHunt(locations, options, variantOffset),
      source: 'local',
      notice: 'AI endpoint unavailable — crafted fresh rhymes with the built-in campus engine.',
    };
  }
}

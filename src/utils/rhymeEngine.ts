import { CAMPUS_ARCHETYPES, type CampusArchetype } from '../data/campusLexicon';
import type {
  CampusLocationInput,
  Difficulty,
  GeneratedClue,
  HuntOptions,
  HuntTone,
  RhymeScheme,
} from '../types/hunt';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/**
 * Matches a user-entered campus location name against known archetypes using
 * exact phrase and token-boundary scoring.
 */
export function matchArchetype(locationName: string): CampusArchetype | null {
  const norm = normalize(locationName);
  if (!norm) return null;
  const tokens = new Set(norm.split(' '));

  let best: CampusArchetype | null = null;
  let bestScore = 0;

  for (const archetype of CAMPUS_ARCHETYPES) {
    let score = 0;
    for (const kw of archetype.keywords) {
      const kwNorm = normalize(kw);
      if (norm === kwNorm) {
        score += 10;
      } else if (kwNorm.includes(' ') && norm.includes(kwNorm)) {
        score += 7;
      } else if (tokens.has(kwNorm)) {
        score += 5;
      } else if (kwNorm.length >= 4 && norm.includes(kwNorm)) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = archetype;
    }
  }

  return bestScore >= 2 ? best : null;
}

const TONE_OPENERS: Record<HuntTone, string[]> = {
  witty: [
    'Keep your wits sharp and your campus map straight—',
    'No skipping ahead (and yes, this counts as your fate)—',
  ],
  adventurous: [
    'Step lively, explorers, the compass pulls true—',
    'Onward brave freshers, a landmark calls you—',
  ],
  mysterious: [
    'Follow the hush where the old shadows bend—',
    'Whisper the riddle and turn the next bend—',
  ],
  welcoming: [
    'Welcome new crew, take a breath and explore—',
    'Smile as you stroll past each bright campus door—',
  ],
};

const STOP_TRANSITIONS: Record<number, { aabb: string; abab: string; limerick: string }> = {
  1: {
    aabb: 'Your very first riddle begins right today,',
    abab: 'First on your route as the hunt comes alive,',
    limerick: 'Your very first stop starts the cheer,',
  },
  5: {
    aabb: 'One final landmark seals the victory crown,',
    abab: 'The fifth and last stop waits to crown your team,',
    limerick: 'One final bright stop seals the race,',
  },
};

function generateCustomStanza(
  locationName: string,
  scheme: RhymeScheme,
  difficulty: Difficulty,
  tone: HuntTone,
  variantIndex: number,
  stopNumber: number
): string[] {
  const cleanName = locationName.trim();
  const words = cleanName.split(/\s+/).filter(Boolean);
  const firstLetter = cleanName.charAt(0).toUpperCase();
  const wordCountLabel = words.length === 1 ? 'a single bright word' : `${words.length} familiar words`;
  const charCount = cleanName.replace(/\s+/g, '').length;
  const opener = TONE_OPENERS[tone][variantIndex % TONE_OPENERS[tone].length].replace(/—$/, ',');

  if (scheme === 'limerick') {
    if (difficulty === 'easy') {
      return [
        `A landmark beginning with "${firstLetter}" calls you,`,
        `Count ${charCount} letters to verify true.`,
        `Walk briskly and stare,`,
        `At the clues waiting there—`,
        `Your next envelope pops into view!`,
      ];
    }
    return [
      `A secret spot known far and wide,`,
      `Where memories and footpaths collide.`,
      `With ${wordCountLabel} bright,`,
      `And "${firstLetter}" first in sight—`,
      `Your clue waits where campus tales hide!`,
    ];
  }

  if (scheme === 'abab') {
    const trueAbab: [string, string, string, string][] = [
      [
        `Seek out a landmark in ${wordCountLabel} known,`,
        `Whose name begins with "${firstLetter}"—go search with glee,`,
        `Along the winding paths our campus owns,`,
        `Your hidden envelope awaits the key.`,
      ],
      [
        `A favorite corner waits along your pace,`,
        `With ${charCount} neat letters hidden in its name,`,
        `Follow the footsteps drifting through this place,`,
        `And claim the card that wins this freshers’ game.`,
      ],
      [
        `Look round the grounds where campus tales appear,`,
        `Its title starts with "${firstLetter}"—search left and right,`,
        `Ask where the students gather year by year,`,
        `And spot your golden riddle hiding bright.`,
      ],
    ];
    return trueAbab[variantIndex % trueAbab.length];
  }

  // AABB default for custom unknown campus locations
  const polishedSets: [string, string, string, string][] = [
    [
      stopNumber === 1
        ? STOP_TRANSITIONS[1].aabb
        : stopNumber === 5
          ? STOP_TRANSITIONS[5].aabb
          : 'Keep up your stride across the campus lane,',
      'A classic landmark calls you once again.',
      `It uses ${wordCountLabel} and starts with "${firstLetter}" too,`,
      'Look sharp—your next bright ribbon waits for you!',
    ],
    [
      `Count ${charCount} letters—there’s no time to wait,`,
      'Walk briskly out before the bell rings late.',
      `Its title starts with "${firstLetter}"—check every sign,`,
      'And grab the clue tucked neatly down the line!',
    ],
    [
      opener,
      'Toward the familiar sight that gently calls.',
      difficulty === 'easy'
        ? `Spell out "${firstLetter}…" along the campus walls,`
        : 'Where clues are tucked beside the quiet walls,',
      'Check every corner till the answer falls!',
    ],
  ];
  return polishedSets[variantIndex % polishedSets.length];
}

function weaveDetailLine(detail: string, scheme: RhymeScheme, stopNumber: number): string[] {
  const cleaned = detail.trim().replace(/[.?!]+$/, '');
  if (!cleaned) return [];

  if (scheme === 'limerick') {
    return [`(Extra whisper: peek ${cleaned.toLowerCase()}!)`];
  }
  if (stopNumber === 5) {
    return [
      `When you arrive, look ${cleaned.toLowerCase()},`,
      'And cheer—the final treasure rests inside your reach!',
    ];
  }
  return [
    `When close enough to pause, look ${cleaned.toLowerCase()},`,
    'That quiet little spot conceals the proof!',
  ];
}

function buildHint(
  archetype: CampusArchetype | null,
  location: CampusLocationInput,
  difficulty: Difficulty,
  variantIndex: number
): string {
  const parts: string[] = [];
  if (archetype) {
    const pool = archetype.hints[difficulty];
    parts.push(pool[variantIndex % pool.length]);
  } else {
    const name = location.name.trim();
    const initial = name.charAt(0).toUpperCase();
    const letters = name.replace(/\s+/g, '').length;
    if (difficulty === 'easy') {
      parts.push(`Starts with "${initial}" and has ${letters} letters (without spaces).`);
    } else if (difficulty === 'classic') {
      parts.push(`Look for a campus spot beginning with the letter "${initial}".`);
    } else {
      parts.push(`Count ${letters} letters in total—ask a senior if you need a nudge.`);
    }
  }

  if (location.detail.trim()) {
    parts.push(`Spotter note: ${location.detail.trim()}.`);
  }

  return parts.join(' ');
}

export function generateCheckInCode(locationName: string, stopNumber: number): string {
  const letters = locationName.toUpperCase().replace(/[^A-Z]/g, '');
  const prefix = (letters.slice(0, 3) || 'STP').padEnd(3, 'X');
  const num = (hashSeed(`${locationName}-${stopNumber}`) % 899) + 100;
  return `${prefix}-${num}`;
}

export function generateSingleClue(
  location: CampusLocationInput,
  stopNumber: number,
  options: HuntOptions,
  variantOffset = 0
): GeneratedClue {
  const archetype = matchArchetype(location.name);
  const seed = hashSeed(`${location.name}-${options.tone}-${options.difficulty}-${stopNumber}`);
  const variantIndex = seed + variantOffset;

  let baseLines: string[];

  if (archetype) {
    const pool = archetype.stanzas[options.scheme];
    const selected = pool[variantIndex % pool.length];
    baseLines = [...selected];
  } else {
    baseLines = generateCustomStanza(
      location.name,
      options.scheme,
      options.difficulty,
      options.tone,
      variantIndex,
      stopNumber
    );
  }

  // Subtly adapt tone/stop context with a charming final note if a custom landmark detail exists
  const detailLines = weaveDetailLine(location.detail, options.scheme, stopNumber);
  if (detailLines.length > 0 && options.difficulty !== 'tricky') {
    baseLines = [...baseLines, detailLines[0]];
    if (detailLines[1] && options.scheme !== 'limerick') {
      // Keep the extra note crisp as a single italic compass nudge rather than breaking meter
      baseLines = baseLines.slice(0, -1);
      baseLines.push(`Look closely: ${location.detail.trim().replace(/[.?!]+$/, '')}.`);
    }
  } else if (stopNumber === 5 && options.scheme !== 'limerick') {
    baseLines.push('Five stops complete—your freshers’ crown awaits here!');
  }

  const hint = buildHint(archetype, location, options.difficulty, variantIndex);

  return {
    id: `clue-${stopNumber}-${location.id}`,
    stopNumber,
    locationId: location.id,
    locationName: location.name.trim(),
    locationDetail: location.detail.trim(),
    lines: baseLines,
    hint,
    rhymeScheme: options.scheme,
    archetypeLabel: archetype ? archetype.label : 'Custom Campus Spot',
    checkInCode: generateCheckInCode(location.name, stopNumber),
    variantIndex: variantOffset,
    isEdited: false,
    source: 'local',
  };
}

export function generateLocalHunt(
  locations: CampusLocationInput[],
  options: HuntOptions,
  variantOffset = 0
): GeneratedClue[] {
  return locations.map((loc, idx) =>
    generateSingleClue(loc, idx + 1, options, variantOffset)
  );
}

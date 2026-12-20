import type { CampusLocationInput, HuntOptions, SavedHunt } from '../types/hunt';

const DRAFT_KEY = 'scavanger_draft_v1';
const SAVED_HUNTS_KEY = 'scavanger_saved_hunts_v1';

export interface DraftState {
  locations: CampusLocationInput[];
  options: HuntOptions;
}

export function loadDraft(): DraftState | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DraftState;
    if (!Array.isArray(parsed.locations) || parsed.locations.length !== 5 || !parsed.options) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveDraft(draft: DraftState): void {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

export function loadSavedHunts(): SavedHunt[] {
  try {
    const raw = window.localStorage.getItem(SAVED_HUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedHunt[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistSavedHunts(hunts: SavedHunt[]): void {
  try {
    window.localStorage.setItem(SAVED_HUNTS_KEY, JSON.stringify(hunts));
  } catch {
    // Ignore storage errors gracefully.
  }
}

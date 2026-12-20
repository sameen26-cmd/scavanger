import type { CampusLocationInput, ValidationErrors } from '../types/hunt';

export const REQUIRED_LOCATIONS = 5;
const MAX_LOCATION_LENGTH = 60;
const MAX_DETAIL_LENGTH = 100;

export function validateLocations(locations: CampusLocationInput[]): ValidationErrors {
  const errors: ValidationErrors = { locations: {} };

  if (locations.length !== REQUIRED_LOCATIONS) {
    errors.general = `Please provide exactly ${REQUIRED_LOCATIONS} campus locations.`;
    return errors;
  }

  const seen = new Map<string, string>();

  for (let i = 0; i < locations.length; i += 1) {
    const loc = locations[i];
    const name = loc.name.trim();
    const detail = loc.detail.trim();

    if (!name) {
      errors.locations[loc.id] = `Stop ${i + 1} needs a campus location name.`;
      continue;
    }

    if (name.length < 2) {
      errors.locations[loc.id] = 'Location name must be at least 2 characters.';
      continue;
    }

    if (name.length > MAX_LOCATION_LENGTH) {
      errors.locations[loc.id] = `Keep location names under ${MAX_LOCATION_LENGTH} characters.`;
      continue;
    }

    if (detail.length > MAX_DETAIL_LENGTH) {
      errors.locations[loc.id] = `Landmark detail must be under ${MAX_DETAIL_LENGTH} characters.`;
      continue;
    }

    const normalized = name.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(normalized)) {
      errors.locations[loc.id] = `Duplicate location (same as Stop ${seen.get(normalized)}). Choose a distinct spot.`;
      continue;
    }

    seen.set(normalized, String(i + 1));
  }

  const count = Object.keys(errors.locations).length;
  if (count > 0) {
    errors.general =
      count === 1
        ? 'Fix the highlighted stop before generating clues.'
        : `Please fix the ${count} highlighted stops before generating clues.`;
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Boolean(errors.general) || Object.keys(errors.locations).length > 0;
}

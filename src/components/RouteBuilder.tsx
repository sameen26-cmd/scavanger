import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Eraser,
  Loader2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { QUICK_LOCATION_CHIPS } from '../data/samplePresets';
import type {
  CampusLocationInput,
  Difficulty,
  EngineStatus,
  HuntOptions,
  HuntTone,
  RhymeScheme,
  ValidationErrors,
} from '../types/hunt';
import { matchArchetype } from '../utils/rhymeEngine';

interface RouteBuilderProps {
  locations: CampusLocationInput[];
  options: HuntOptions;
  errors: ValidationErrors;
  isGenerating: boolean;
  engineStatus: EngineStatus;
  preferAi: boolean;
  onTogglePreferAi: (next: boolean) => void;
  onUpdateLocation: (id: string, field: 'name' | 'detail', value: string) => void;
  onMoveLocation: (index: number, direction: -1 | 1) => void;
  onQuickFillChip: (locationName: string) => void;
  onUpdateOptions: (patch: Partial<HuntOptions>) => void;
  onGenerate: () => void;
  onLoadSample: () => void;
  onClearAll: () => void;
}

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'classic', label: 'Classic' },
  { value: 'tricky', label: 'Tricky' },
];

const SCHEMES: { value: RhymeScheme; label: string }[] = [
  { value: 'aabb', label: 'AABB' },
  { value: 'abab', label: 'ABAB' },
  { value: 'limerick', label: 'Limerick' },
];

const TONES: { value: HuntTone; label: string }[] = [
  { value: 'witty', label: 'Witty Freshers' },
  { value: 'adventurous', label: 'Adventurous' },
  { value: 'mysterious', label: 'Mysterious' },
  { value: 'welcoming', label: 'Warm & Welcoming' },
];

export function RouteBuilder({
  locations,
  options,
  errors,
  isGenerating,
  engineStatus,
  preferAi,
  onTogglePreferAi,
  onUpdateLocation,
  onMoveLocation,
  onQuickFillChip,
  onUpdateOptions,
  onGenerate,
  onLoadSample,
  onClearAll,
}: RouteBuilderProps) {
  const filledCount = locations.filter((l) => l.name.trim().length > 0).length;
  const usedNames = new Set(locations.map((l) => l.name.trim().toLowerCase()));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onGenerate();
  };

  return (
    <form className="paper-sheet" onSubmit={handleSubmit} noValidate>
      <div className="sheet-header">
        <div>
          <p className="sheet-kicker">Step 1 · Route Planner</p>
          <h2 className="sheet-title">5 Campus Locations</h2>
          <p className="sheet-description">
            Order the trail from Stop 01 to the Grand Finale ({filledCount}/5 filled).
          </p>
        </div>
        <button
          id="btn-sample-inline"
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onLoadSample}
          title="Fill with a classic campus orientation trail"
        >
          <Sparkles size={14} />
          Sample
        </button>
      </div>

      {errors.general && (
        <div className="error-banner" role="alert" id="validation-error-banner">
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{errors.general}</span>
        </div>
      )}

      <div className="stops-list">
        {locations.map((loc, index) => {
          const isFinale = index === locations.length - 1;
          const stopError = errors.locations[loc.id];
          const archetype = loc.name.trim().length >= 2 ? matchArchetype(loc.name) : null;

          return (
            <div
              key={loc.id}
              className={`stop-row ${stopError ? 'has-error' : ''} ${isFinale ? 'is-finale' : ''}`}
            >
              <div className="stop-badge" aria-label={`Stop ${index + 1}`}>
                0{index + 1}
              </div>

              <div className="stop-inputs">
                <div className="stop-meta-line">
                  <label htmlFor={`location-name-${index + 1}`} className="field-label" style={{ marginBottom: 0 }}>
                    {isFinale ? 'Final Destination' : `Stop ${index + 1}`}
                  </label>
                  {isFinale ? (
                    <span className="stop-finale-tag">Grand Finale</span>
                  ) : archetype ? (
                    <span className="stop-archetype-hint">{archetype.label}</span>
                  ) : null}
                </div>

                <input
                  id={`location-name-${index + 1}`}
                  type="text"
                  className={`text-input ${stopError ? 'has-error' : ''}`}
                  placeholder={
                    index === 0
                      ? 'e.g., Central Library'
                      : index === 1
                        ? 'e.g., Courtyard Fountain'
                        : index === 2
                          ? 'e.g., Main Canteen'
                          : index === 3
                            ? 'e.g., Clock Tower'
                            : 'e.g., Open-Air Amphitheatre'
                  }
                  value={loc.name}
                  maxLength={65}
                  onChange={(e) => onUpdateLocation(loc.id, 'name', e.target.value)}
                  aria-invalid={Boolean(stopError)}
                  aria-describedby={stopError ? `location-error-${index + 1}` : undefined}
                />

                <input
                  id={`location-detail-${index + 1}`}
                  type="text"
                  className="text-input detail-input"
                  placeholder="Optional hint (e.g., red banyan bench)"
                  value={loc.detail}
                  maxLength={105}
                  onChange={(e) => onUpdateLocation(loc.id, 'detail', e.target.value)}
                />

                {stopError && (
                  <p id={`location-error-${index + 1}`} className="field-error-text">
                    {stopError}
                  </p>
                )}
              </div>

              <div className="stop-controls" aria-label={`Reorder stop ${index + 1}`}>
                <button
                  id={`move-up-${index + 1}`}
                  type="button"
                  className="icon-btn"
                  disabled={index === 0}
                  onClick={() => onMoveLocation(index, -1)}
                  title="Move stop earlier"
                  aria-label={`Move stop ${index + 1} up`}
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  id={`move-down-${index + 1}`}
                  type="button"
                  className="icon-btn"
                  disabled={index === locations.length - 1}
                  onClick={() => onMoveLocation(index, 1)}
                  title="Move stop later"
                  aria-label={`Move stop ${index + 1} down`}
                >
                  <ArrowDown size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="quick-chips-section">
        <div className="quick-chips-label">
          <span>Quick-add campus spots</span>
          <span>Click to fill next empty stop</span>
        </div>
        <div className="quick-chips-wrap">
          {QUICK_LOCATION_CHIPS.slice(0, 10).map((chip) => {
            const isUsed = usedNames.has(chip.toLowerCase());
            return (
              <button
                key={chip}
                type="button"
                className="chip-btn"
                disabled={isUsed || filledCount === 5}
                onClick={() => onQuickFillChip(chip)}
              >
                + {chip}
              </button>
            );
          })}
        </div>
      </div>

      <div className="tuning-section">
        <div className="field-group">
          <label htmlFor="hunt-title-input" className="field-label">
            Hunt Title
            <span className="field-label-optional">Optional</span>
          </label>
          <input
            id="hunt-title-input"
            type="text"
            className="text-input"
            placeholder="e.g., Freshers’ Welcome Trail 2026"
            value={options.title}
            maxLength={70}
            onChange={(e) => onUpdateOptions({ title: e.target.value })}
          />
        </div>

        <div className="tuning-grid">
          <div>
            <span className="field-label">Difficulty</span>
            <div className="segmented-control" role="group" aria-label="Difficulty level">
              {DIFFICULTIES.map((item) => (
                <button
                  key={item.value}
                  id={`difficulty-${item.value}`}
                  type="button"
                  className={`segmented-btn ${options.difficulty === item.value ? 'is-active' : ''}`}
                  onClick={() => onUpdateOptions({ difficulty: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="field-label">Rhyme Scheme</span>
            <div className="segmented-control" role="group" aria-label="Rhyme scheme">
              {SCHEMES.map((item) => (
                <button
                  key={item.value}
                  id={`scheme-${item.value}`}
                  type="button"
                  className={`segmented-btn ${options.scheme === item.value ? 'is-active' : ''}`}
                  onClick={() => onUpdateOptions({ scheme: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="hunt-tone-select" className="field-label">
            Clue Tone & Vibe
          </label>
          <select
            id="hunt-tone-select"
            className="select-input"
            value={options.tone}
            onChange={(e) => onUpdateOptions({ tone: e.target.value as HuntTone })}
          >
            {TONES.map((tone) => (
              <option key={tone.value} value={tone.value}>
                {tone.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group" style={{ marginBottom: 0 }}>
          <label htmlFor="hunt-start-note" className="field-label">
            Kickoff Note / Rule
            <span className="field-label-optional">Printed on start sheet</span>
          </label>
          <textarea
            id="hunt-start-note"
            className="text-area"
            placeholder="e.g., Stay together as a squad and snap a selfie beside each check-in code!"
            value={options.startNote}
            maxLength={220}
            onChange={(e) => onUpdateOptions({ startNote: e.target.value })}
          />
        </div>

        <div className="engine-status-row">
          <span>
            <span className={`engine-dot ${engineStatus.aiAvailable && preferAi ? 'is-ai' : ''}`} />
            {engineStatus.aiAvailable && preferAi
              ? `Live AI Engine (${engineStatus.provider})`
              : 'Built-in Campus Rhyme Engine'}
          </span>
          {engineStatus.aiAvailable ? (
            <button
              id="toggle-ai-engine"
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ padding: '0.2rem 0.5rem', fontSize: '0.73rem' }}
              onClick={() => onTogglePreferAi(!preferAi)}
            >
              Use {preferAi ? 'Local' : 'AI'}
            </button>
          ) : (
            <span style={{ fontSize: '0.71rem', color: 'var(--ink-faint)' }}>Works offline</span>
          )}
        </div>
      </div>

      <button
        id="generate-clues-btn"
        type="submit"
        className="btn btn-primary btn-lg"
        disabled={isGenerating}
      >
        {isGenerating ? (
          <>
            <Loader2 size={17} className="spin" />
            Crafting 5 Rhyming Clues…
          </>
        ) : (
          <>
            <Wand2 size={17} />
            Generate 5 Rhyming Clues
          </>
        )}
      </button>

      <div className="builder-secondary-actions">
        <button
          id="clear-all-btn"
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onClearAll}
        >
          <Eraser size={14} />
          Clear stops
        </button>
        <span style={{ fontSize: '0.74rem', color: 'var(--ink-faint)' }}>
          Draft auto-saved locally
        </span>
      </div>
    </form>
  );
}

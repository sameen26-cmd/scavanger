import { ArrowUpRight, Bookmark, Trash2 } from 'lucide-react';
import type { SavedHunt } from '../types/hunt';

interface SavedHuntsViewProps {
  hunts: SavedHunt[];
  onLoadHunt: (hunt: SavedHunt) => void;
  onDeleteHunt: (id: string) => void;
  onGoToWriter: () => void;
}

export function SavedHuntsView({
  hunts,
  onLoadHunt,
  onDeleteHunt,
  onGoToWriter,
}: SavedHuntsViewProps) {
  return (
    <section className="saved-hunts-wrapper" aria-label="Saved scavenger hunts">
      <div className="paper-sheet">
        <div className="sheet-header" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
          <div>
            <p className="sheet-kicker">Local Library</p>
            <h2 className="sheet-title">Saved Treasure Hunts</h2>
            <p className="sheet-description">
              Routes you bookmark are stored securely in your browser for quick orientation day reuse.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={onGoToWriter}>
            New Hunt
          </button>
        </div>
      </div>

      {hunts.length === 0 ? (
        <div
          className="paper-sheet"
          style={{ marginTop: '1.25rem', textAlign: 'center', padding: '3rem 1.5rem' }}
        >
          <Bookmark size={28} color="#9b9485" style={{ marginBottom: '0.65rem' }} />
          <h3 className="sheet-title" style={{ marginBottom: '0.35rem' }}>
            No saved hunts yet
          </h3>
          <p className="sheet-description" style={{ maxWidth: '40ch', margin: '0 auto 1.25rem' }}>
            Generate a five-stop campus trail in the Clue Studio and click Save to keep a copy here.
          </p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onGoToWriter}>
            Back to Clue Studio
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {hunts.map((hunt) => (
            <article key={hunt.id} className="saved-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span className="preset-scheme-tag">
                    {hunt.options.scheme.toUpperCase()} · {hunt.options.difficulty}
                  </span>
                  <span style={{ fontSize: '0.73rem', color: 'var(--ink-faint)' }}>
                    {new Date(hunt.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="sheet-title" style={{ fontSize: '1.15rem' }}>
                  {hunt.options.title.trim() || 'Freshers’ Campus Scavenger Hunt'}
                </h3>
              </div>

              <ul className="saved-stops-preview">
                {hunt.locations.map((loc, idx) => (
                  <li key={loc.id} className="saved-stop-pill">
                    {idx + 1}. {loc.name}
                  </li>
                ))}
              </ul>

              <div className="saved-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onLoadHunt(hunt)}
                >
                  Open Trail <ArrowUpRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ color: 'var(--danger)' }}
                  onClick={() => onDeleteHunt(hunt.id)}
                  aria-label={`Delete ${hunt.options.title || 'saved hunt'}`}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

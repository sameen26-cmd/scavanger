import { ArrowRight, Compass } from 'lucide-react';
import campusMapImg from '../assets/campus-map.jpg';
import { SAMPLE_TRAILS, type SampleTrail } from '../data/samplePresets';

interface EmptyMapStateProps {
  onSelectPreset: (preset: SampleTrail) => void;
}

export function EmptyMapState({ onSelectPreset }: EmptyMapStateProps) {
  return (
    <section className="empty-showcase" aria-label="Treasure hunt preview">
      <div className="map-frame">
        <img
          src={campusMapImg}
          alt="Illustrated vintage campus treasure map showing five connected landmarks and a dashed trail"
        />
        <div className="map-caption-bar">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
            <Compass size={15} color="#214e3b" />
            5 connected stops · 1 unforgettable orientation walk
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            AABB · ABAB · LIMERICK
          </span>
        </div>
      </div>

      <div className="empty-body">
        <p className="sheet-kicker">Freshers’ Treasure Hunt Studio</p>
        <h2 className="empty-headline">Turn five campus spots into a rhyming trail.</h2>
        <p className="empty-lead">
          Enter any five stops on the left—like your library, fountain, canteen, or hostel common
          room—and instantly craft rhyming stanzas, spoiler-free player cards, an organizer answer
          key, and an interactive envelope preview.
        </p>

        <div className="presets-grid">
          {SAMPLE_TRAILS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-${preset.id}`}
              type="button"
              className="preset-card"
              onClick={() => onSelectPreset(preset)}
            >
              <span className="preset-scheme-tag">
                {preset.options.scheme?.toUpperCase()} · {preset.options.difficulty}
              </span>
              <span className="preset-title">{preset.label}</span>
              <span className="preset-desc">{preset.description}</span>
              <span
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.45rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--accent-forest)',
                }}
              >
                Try this trail <ArrowRight size={13} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

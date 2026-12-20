import { useState } from 'react';
import { Printer, X } from 'lucide-react';
import type { GeneratedClue, HuntOptions } from '../types/hunt';

interface PrintSheetProps {
  clues: GeneratedClue[];
  options: HuntOptions;
  onClose: () => void;
}

export function PrintSheet({ clues, options, onClose }: PrintSheetProps) {
  const [includeOrganizerKey, setIncludeOrganizerKey] = useState(true);
  const title = options.title.trim() || 'Freshers’ Campus Scavenger Hunt';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel is-wide">
        <div className="modal-header no-print">
          <div>
            <p className="sheet-kicker">Cut-Out Print Sheet</p>
            <h3 id="print-modal-title" className="sheet-title">
              Ready-to-Print Clue Cards
            </h3>
            <p className="sheet-description">
              Print on A4 cardstock, cut along the dashed borders, and slip each card into an envelope.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                cursor: 'pointer',
                color: 'var(--ink-secondary)',
                whiteSpace: 'nowrap',
              }}
            >
              <input
                type="checkbox"
                checked={includeOrganizerKey}
                onChange={(e) => setIncludeOrganizerKey(e.target.checked)}
              />
              Answer Key
            </label>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              Print Now
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close print preview">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="print-cards-grid">
          {clues.map((clue) => (
            <div key={clue.id} className="print-clue-card">
              <div>
                <div className="print-card-head">
                  <span>{title}</span>
                  <span>{clue.stopNumber === 5 ? 'FINAL · 5/5' : `CLUE ${clue.stopNumber}/5`}</span>
                </div>
                <div className="print-card-verse">
                  {clue.lines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
              <div className="print-card-foot">
                <span>Check-in Code: <strong>{clue.checkInCode}</strong></span>
                <span>{clue.rhymeScheme.toUpperCase()} · Cut along dashed edge</span>
              </div>
            </div>
          ))}

          {includeOrganizerKey && (
            <div className="print-clue-card" style={{ background: '#f8f3e8' }}>
              <div>
                <div className="print-card-head" style={{ color: '#b54d35' }}>
                  <span>ORGANIZER ANSWER KEY</span>
                  <span>KEEP SECRET</span>
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', lineHeight: 1.65 }}>
                  {clues.map((clue) => (
                    <li key={clue.id}>
                      <strong>{clue.locationName}</strong>
                      {clue.locationDetail ? ` (${clue.locationDetail})` : ''} —{' '}
                      <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                        {clue.checkInCode}
                      </code>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="print-card-foot">
                <span>{options.startNote.trim() || 'Hide Envelope #1 at the kickoff point.'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

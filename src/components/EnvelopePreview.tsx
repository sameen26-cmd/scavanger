import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, X } from 'lucide-react';
import type { GeneratedClue } from '../types/hunt';

interface EnvelopePreviewProps {
  title: string;
  clues: GeneratedClue[];
  onClose: () => void;
}

export function EnvelopePreview({ title, clues, onClose }: EnvelopePreviewProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [unsealed, setUnsealed] = useState<Record<number, boolean>>({});
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const clue = clues[stepIndex];
  const isOpen = Boolean(unsealed[clue.stopNumber]);

  const changeStep = (nextIndex: number) => {
    setStepIndex(nextIndex);
    setGuess('');
    setFeedback(null);
    setShowHint(false);
  };

  const handleCheckGuess = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedGuess = guess.trim().toLowerCase();
    const target = clue.locationName.trim().toLowerCase();
    if (!cleanedGuess) return;

    const targetWords = target.split(/\s+/).filter((w) => w.length >= 4);
    const matches =
      cleanedGuess === target ||
      target.includes(cleanedGuess) ||
      cleanedGuess.includes(target) ||
      targetWords.some((w) => cleanedGuess.includes(w));

    if (matches) {
      setFeedback({
        ok: true,
        text: `Spot on! Answer: ${clue.locationName} · Check-in code ${clue.checkInCode}`,
      });
    } else {
      setFeedback({
        ok: false,
        text: 'Not quite that campus spot — try another guess or peek at the hint!',
      });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="envelope-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <p className="sheet-kicker">Fresher Play-Test Mode</p>
            <h3 id="envelope-modal-title" className="sheet-title">
              {title || 'Campus Treasure Hunt'}
            </h3>
            <p className="sheet-description">
              Experience each envelope the way new students will on hunt day.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close preview">
            <X size={18} />
          </button>
        </div>

        <div className="envelope-card">
          <p className="clue-label-title" style={{ marginBottom: '0.4rem' }}>
            {clue.stopNumber === 5 ? 'Final Envelope · 5 of 5' : `Envelope ${clue.stopNumber} of 5`}
          </p>

          {!isOpen ? (
            <>
              <button
                id="wax-seal-open-btn"
                type="button"
                className="wax-seal-btn"
                onClick={() => setUnsealed((prev) => ({ ...prev, [clue.stopNumber]: true }))}
              >
                0{clue.stopNumber}
              </button>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Tap the wax seal to break open Clue #{clue.stopNumber}
              </p>
            </>
          ) : (
            <div style={{ animation: 'softPop 220ms ease' }}>
              <div className="envelope-verse">
                {clue.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <form className="guess-row" onSubmit={handleCheckGuess}>
                <input
                  id="envelope-guess-input"
                  type="text"
                  className="text-input"
                  style={{ background: '#fff' }}
                  placeholder="Type your guess for this location..."
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Check
                </button>
              </form>

              {feedback && (
                <p className={`guess-feedback ${feedback.ok ? 'is-ok' : 'is-miss'}`}>
                  {feedback.ok && <CheckCircle2 size={14} style={{ verticalAlign: -2, marginRight: 5 }} />}
                  {feedback.text}
                </p>
              )}

              <div style={{ marginTop: '0.85rem' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowHint((prev) => !prev)}
                >
                  <Lightbulb size={13} />
                  {showHint ? 'Hide hint' : 'Need a hint?'}
                </button>
                {showHint && (
                  <p style={{ fontSize: '0.82rem', color: '#5f4310', marginTop: '0.35rem' }}>
                    {clue.hint}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="envelope-nav-row">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={stepIndex === 0}
            onClick={() => changeStep(stepIndex - 1)}
          >
            <ArrowLeft size={14} />
            Previous
          </button>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            Stop {stepIndex + 1} / {clues.length}
          </span>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={stepIndex === clues.length - 1}
            onClick={() => changeStep(stepIndex + 1)}
          >
            Next
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

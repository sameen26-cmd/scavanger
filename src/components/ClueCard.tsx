import { useState } from 'react';
import {
  Check,
  Copy,
  Lightbulb,
  MapPin,
  Pencil,
  RefreshCw,
  Volume2,
  X,
} from 'lucide-react';
import type { GeneratedClue } from '../types/hunt';

interface ClueCardProps {
  clue: GeneratedClue;
  showAnswer: boolean;
  isHighlighted: boolean;
  animationDelayMs: number;
  onRerhyme: (stopNumber: number) => void;
  onSaveEdit: (stopNumber: number, newLines: string[]) => void;
  onCopy: (clue: GeneratedClue) => void;
  onFocusStop: (stopNumber: number) => void;
}

export function ClueCard({
  clue,
  showAnswer,
  isHighlighted,
  animationDelayMs,
  onRerhyme,
  onSaveEdit,
  onCopy,
  onFocusStop,
}: ClueCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [copied, setCopied] = useState(false);

  const isFinale = clue.stopNumber === 5;

  const startEditing = () => {
    setDraftText(clue.lines.join('\n'));
    setIsEditing(true);
  };

  const commitEdit = () => {
    const nextLines = draftText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (nextLines.length > 0) {
      onSaveEdit(clue.stopNumber, nextLines);
    }
    setIsEditing(false);
  };

  const handleCopy = () => {
    onCopy(clue);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(clue.lines.join('. '));
    utterance.rate = 0.94;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article
      id={`clue-card-${clue.stopNumber}`}
      className={`clue-card ${isFinale ? 'is-finale' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      style={{ animationDelay: `${animationDelayMs}ms` }}
      onMouseEnter={() => onFocusStop(clue.stopNumber)}
    >
      <div className="clue-card-top">
        <div className="clue-heading-group">
          <div className="clue-number-seal" aria-hidden="true">
            0{clue.stopNumber}
          </div>
          <div>
            <p className="clue-label-title">
              {isFinale ? 'Clue 5 of 5 · Grand Finale' : `Clue ${clue.stopNumber} of 5`}
            </p>
            <p className="clue-scheme-sub">
              {clue.rhymeScheme.toUpperCase()} rhyme · {showAnswer ? clue.archetypeLabel : 'Destination hidden'}
              {clue.isEdited && (
                <span className="clue-edited-badge" style={{ marginLeft: '0.5rem' }}>
                  Edited
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="clue-card-actions">
          <button
            id={`btn-rerhyme-${clue.stopNumber}`}
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onRerhyme(clue.stopNumber)}
            title="Write a fresh rhyming variation for this stop"
          >
            <RefreshCw size={13} />
            Re-rhyme
          </button>
          <button
            id={`btn-edit-${clue.stopNumber}`}
            type="button"
            className="icon-btn"
            onClick={startEditing}
            title="Edit clue manually"
            aria-label={`Edit clue ${clue.stopNumber}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={handleSpeak}
            title="Read clue aloud"
            aria-label={`Read clue ${clue.stopNumber} aloud`}
          >
            <Volume2 size={14} />
          </button>
          <button
            id={`btn-copy-${clue.stopNumber}`}
            type="button"
            className="icon-btn"
            onClick={handleCopy}
            title="Copy this clue"
            aria-label={`Copy clue ${clue.stopNumber}`}
          >
            {copied ? <Check size={14} color="#214e3b" /> : <Copy size={14} />}
          </button>
        </div>
      </div>

      {isEditing ? (
        <div>
          <textarea
            id={`clue-edit-input-${clue.stopNumber}`}
            className="clue-edit-area"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            aria-label={`Edit lines for clue ${clue.stopNumber}`}
          />
          <div className="clue-edit-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={commitEdit}>
              <Check size={14} />
              Save verse
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setIsEditing(false)}>
              <X size={14} />
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="clue-verse-block">
          {clue.lines.map((line, idx) => {
            const isDetailNote = line.startsWith('Look closely:') || line.startsWith('(Extra whisper:');
            return (
              <p key={idx} className={`clue-line ${isDetailNote ? 'is-detail-line' : ''}`}>
                {line}
              </p>
            );
          })}
        </div>
      )}

      <div className="clue-footer-bar">
        <button
          id={`btn-hint-${clue.stopNumber}`}
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ paddingLeft: '0.25rem', color: showHint ? '#7c5812' : undefined }}
          onClick={() => setShowHint((prev) => !prev)}
        >
          <Lightbulb size={14} />
          {showHint ? 'Hide bonus hint' : 'Bonus nudge for stuck teams'}
        </button>

        {!showAnswer && (
          <span style={{ fontSize: '0.74rem', color: 'var(--ink-faint)' }}>
            Switch to Organizer Key to reveal destination
          </span>
        )}
      </div>

      {showHint && (
        <div className="clue-hint-box">
          <strong>Hint:</strong> {clue.hint}
        </div>
      )}

      {showAnswer && (
        <div className="answer-key-strip">
          <span className="answer-key-dest" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <MapPin size={14} color="#214e3b" />
            {clue.locationName}
            {clue.locationDetail && (
              <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                — {clue.locationDetail}
              </span>
            )}
          </span>
          <span className="answer-key-code" title="Check-in verification code">
            {clue.checkInCode}
          </span>
        </div>
      )}
    </article>
  );
}

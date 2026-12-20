import { useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileJson,
  MailOpen,
  Printer,
  RefreshCw,
} from 'lucide-react';
import type { EngineSource, GeneratedClue, HuntOptions } from '../types/hunt';
import { ClueCard } from './ClueCard';
import { TrailOverview } from './TrailOverview';

interface ClueResultsProps {
  clues: GeneratedClue[];
  options: HuntOptions;
  source: EngineSource;
  notice?: string;
  isGenerating: boolean;
  onRerhymeOne: (stopNumber: number) => void;
  onSaveEdit: (stopNumber: number, lines: string[]) => void;
  onRegenerateAll: () => void;
  onCopyAll: (includeAnswers: boolean) => void;
  onCopyOne: (clue: GeneratedClue) => void;
  onDownloadTxt: (includeAnswers: boolean) => void;
  onDownloadJson: () => void;
  onSaveHunt: () => void;
  onOpenPrint: () => void;
  onOpenEnvelope: () => void;
}

export function ClueResults({
  clues,
  options,
  source,
  notice,
  isGenerating,
  onRerhymeOne,
  onSaveEdit,
  onRegenerateAll,
  onCopyAll,
  onCopyOne,
  onDownloadTxt,
  onDownloadJson,
  onSaveHunt,
  onOpenPrint,
  onOpenEnvelope,
}: ClueResultsProps) {
  const [showAnswers, setShowAnswers] = useState(true);
  const [activeStop, setActiveStop] = useState<number | null>(1);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleJumpStop = (stopNumber: number) => {
    setActiveStop(stopNumber);
    const el = document.getElementById(`clue-card-${stopNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCopyAll = () => {
    onCopyAll(showAnswers);
    setCopiedAll(true);
    window.setTimeout(() => setCopiedAll(false), 1800);
  };

  const displayTitle = options.title.trim() || 'Freshers’ Campus Scavenger Hunt';

  return (
    <section aria-label="Generated scavenger hunt clues">
      <div className="results-header-card">
        <div className="results-title-row">
          <div>
            <p className="sheet-kicker">Step 2 · Ready to Hide & Print</p>
            <h2 className="results-title">{displayTitle}</h2>
            <div className="results-meta">
              <span className="meta-pill">{options.scheme.toUpperCase()}</span>
              <span className="meta-pill is-terracotta">{options.difficulty}</span>
              <span>{clues.length} sequential stops</span>
              <span>•</span>
              <span>{source === 'ai' ? 'AI-crafted' : 'Built-in rhyme engine'}</span>
            </div>
          </div>

          <div className="mode-toggle" role="group" aria-label="Answer visibility mode">
            <button
              id="mode-player-btn"
              type="button"
              className={`mode-toggle-btn ${!showAnswers ? 'is-active' : ''}`}
              onClick={() => setShowAnswers(false)}
            >
              <EyeOff size={14} />
              Player View
            </button>
            <button
              id="mode-organizer-btn"
              type="button"
              className={`mode-toggle-btn ${showAnswers ? 'is-active' : ''}`}
              onClick={() => setShowAnswers(true)}
            >
              <Eye size={14} />
              Organizer Key
            </button>
          </div>
        </div>

        {notice && <div className="results-notice">{notice}</div>}

        <div className="results-toolbar">
          <button
            id="btn-envelope-preview"
            type="button"
            className="btn btn-accent btn-sm"
            onClick={onOpenEnvelope}
          >
            <MailOpen size={14} />
            Play-Test Envelopes
          </button>

          <button
            id="btn-print-cards"
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onOpenPrint}
          >
            <Printer size={14} />
            Print Cut-Out Cards
          </button>

          <button
            id="btn-copy-all"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopyAll}
          >
            {copiedAll ? <Check size={14} color="#214e3b" /> : <Copy size={14} />}
            {copiedAll ? 'Copied!' : showAnswers ? 'Copy with Key' : 'Copy Clues'}
          </button>

          <button
            id="btn-download-txt"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onDownloadTxt(showAnswers)}
            title="Download as formatted plain text"
          >
            <Download size={14} />
            .TXT
          </button>

          <button
            id="btn-download-json"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onDownloadJson}
            title="Export structured JSON"
          >
            <FileJson size={14} />
            .JSON
          </button>

          <button
            id="btn-save-hunt"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onSaveHunt}
          >
            <Bookmark size={14} />
            Save
          </button>

          <button
            id="btn-regenerate-all"
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={isGenerating}
            onClick={onRegenerateAll}
            style={{ marginLeft: 'auto' }}
          >
            <RefreshCw size={14} className={isGenerating ? 'spin' : ''} />
            Shuffle All
          </button>
        </div>
      </div>

      <TrailOverview
        clues={clues}
        activeStop={activeStop}
        showAnswers={showAnswers}
        onSelectStop={handleJumpStop}
      />

      <div className="clues-stack">
        {options.startNote.trim() && (
          <div className="start-note-banner">
            <strong>Kickoff Rule:</strong> {options.startNote.trim()}
          </div>
        )}

        {clues.map((clue, index) => (
          <ClueCard
            key={`${clue.id}-${clue.variantIndex}`}
            clue={clue}
            showAnswer={showAnswers}
            isHighlighted={activeStop === clue.stopNumber}
            animationDelayMs={index * 55}
            onRerhyme={onRerhymeOne}
            onSaveEdit={onSaveEdit}
            onCopy={onCopyOne}
            onFocusStop={setActiveStop}
          />
        ))}
      </div>
    </section>
  );
}

import type { GeneratedClue } from '../types/hunt';

interface TrailOverviewProps {
  clues: GeneratedClue[];
  activeStop: number | null;
  showAnswers: boolean;
  onSelectStop: (stopNumber: number) => void;
}

export function TrailOverview({ clues, activeStop, showAnswers, onSelectStop }: TrailOverviewProps) {
  return (
    <div className="trail-overview" aria-label="Trail progression overview">
      <div className="trail-track">
        {clues.map((clue) => {
          const isFinale = clue.stopNumber === 5;
          const isActive = activeStop === clue.stopNumber;
          return (
            <button
              key={clue.id}
              type="button"
              className={`trail-node-btn ${isFinale ? 'is-finale' : ''} ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectStop(clue.stopNumber)}
              title={showAnswers ? `Jump to Stop ${clue.stopNumber}: ${clue.locationName}` : `Jump to Clue ${clue.stopNumber}`}
            >
              <span className="trail-node-dot">0{clue.stopNumber}</span>
              <span className="trail-node-label">
                {showAnswers ? clue.locationName : isFinale ? 'Finale' : `Clue ${clue.stopNumber}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

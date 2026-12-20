import { Bookmark, Feather } from 'lucide-react';

interface HeaderProps {
  activeView: 'writer' | 'saved';
  savedCount: number;
  onChangeView: (view: 'writer' | 'saved') => void;
}

export function Header({ activeView, savedCount, onChangeView }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand-group">
          <div className="brand-mark" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="11.5" stroke="#f8f4eb" strokeWidth="1.6" />
              <circle cx="16" cy="16" r="8" stroke="#f8f4eb" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 2" />
              <polygon points="16,4.8 19.2,14.8 16,16 12.8,14.8" fill="#d97257" />
              <polygon points="16,27.2 19.2,17.2 16,16 12.8,17.2" fill="#f8f4eb" />
              <circle cx="16" cy="16" r="2.2" fill="#c89a3c" />
            </svg>
          </div>
          <div className="brand-copy">
            <h1 className="brand-title">Campus Clue Writer</h1>
            <p className="brand-subtitle">Rhyming scavenger hunt trails for freshers’ orientation</p>
          </div>
        </div>

        <nav className="header-nav" aria-label="Primary navigation">
          <button
            id="nav-writer-tab"
            type="button"
            className={`nav-tab ${activeView === 'writer' ? 'is-active' : ''}`}
            onClick={() => onChangeView('writer')}
          >
            <Feather size={15} />
            Clue Studio
          </button>
          <button
            id="nav-saved-tab"
            type="button"
            className={`nav-tab ${activeView === 'saved' ? 'is-active' : ''}`}
            onClick={() => onChangeView('saved')}
          >
            <Bookmark size={15} />
            Saved Hunts
            {savedCount > 0 && <span className="nav-count">{savedCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ClueResults } from './components/ClueResults';
import { EmptyMapState } from './components/EmptyMapState';
import { EnvelopePreview } from './components/EnvelopePreview';
import { Header } from './components/Header';
import { PrintSheet } from './components/PrintSheet';
import { RouteBuilder } from './components/RouteBuilder';
import { SavedHuntsView } from './components/SavedHuntsView';
import {
  SAMPLE_TRAILS,
  createEmptyLocations,
  type SampleTrail,
} from './data/samplePresets';
import type {
  CampusLocationInput,
  EngineSource,
  EngineStatus,
  GeneratedClue,
  HuntOptions,
  SavedHunt,
  ValidationErrors,
} from './types/hunt';
import { fetchEngineStatus, generateCluesWithFallback } from './utils/clueApi';
import {
  downloadTextFile,
  formatClueText,
  formatHuntJson,
  slugifyFilename,
} from './utils/exportFormat';
import { generateSingleClue } from './utils/rhymeEngine';
import { loadDraft, loadSavedHunts, persistSavedHunts, saveDraft } from './utils/storage';
import { hasValidationErrors, validateLocations } from './utils/validation';

const DEFAULT_OPTIONS: HuntOptions = {
  title: 'Freshers’ Orientation Trail',
  startNote: '',
  difficulty: 'classic',
  scheme: 'aabb',
  tone: 'witty',
};

export function App() {
  const initialDraft = loadDraft();

  const [activeView, setActiveView] = useState<'writer' | 'saved'>('writer');
  const [locations, setLocations] = useState<CampusLocationInput[]>(
    initialDraft?.locations ?? createEmptyLocations()
  );
  const [options, setOptions] = useState<HuntOptions>(
    initialDraft?.options ?? DEFAULT_OPTIONS
  );
  const [errors, setErrors] = useState<ValidationErrors>({ locations: {} });
  const [clues, setClues] = useState<GeneratedClue[] | null>(null);
  const [clueSource, setClueSource] = useState<EngineSource>('local');
  const [notice, setNotice] = useState<string | undefined>(undefined);
  const [isGenerating, setIsGenerating] = useState(false);
  const [variantCounter, setVariantCounter] = useState(0);

  const [engineStatus, setEngineStatus] = useState<EngineStatus>({
    aiAvailable: false,
    provider: null,
  });
  const [preferAi, setPreferAi] = useState(true);

  const [savedHunts, setSavedHunts] = useState<SavedHunt[]>(() => loadSavedHunts());
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [showEnvelopeModal, setShowEnvelopeModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2600);
  }, []);

  // Persist route draft automatically.
  useEffect(() => {
    saveDraft({ locations, options });
  }, [locations, options]);

  // Check whether an optional server-side LLM key is configured.
  useEffect(() => {
    let active = true;
    fetchEngineStatus().then((status) => {
      if (active) {
        setEngineStatus(status);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const runGeneration = useCallback(
    async (
      targetLocations: CampusLocationInput[],
      targetOptions: HuntOptions,
      nextVariantOffset: number
    ) => {
      const validation = validateLocations(targetLocations);
      setErrors(validation);
      if (hasValidationErrors(validation)) {
        return;
      }

      setIsGenerating(true);
      setNotice(undefined);

      const useAi = engineStatus.aiAvailable && preferAi;
      const result = await generateCluesWithFallback(
        targetLocations,
        targetOptions,
        useAi,
        nextVariantOffset
      );

      setClues(result.clues);
      setClueSource(result.source);
      setNotice(result.notice);
      setVariantCounter(nextVariantOffset);
      setIsGenerating(false);

      showToast(
        result.source === 'ai'
          ? 'Crafted 5 fresh AI-powered clues!'
          : 'Generated 5 rhyming clues for your trail.'
      );
    },
    [engineStatus.aiAvailable, preferAi, showToast]
  );

  const handleUpdateLocation = (id: string, field: 'name' | 'detail', value: string) => {
    setLocations((prev) =>
      prev.map((loc) => (loc.id === id ? { ...loc, [field]: value } : loc))
    );
    if (errors.locations[id] || errors.general) {
      setErrors((prev) => {
        const nextLocations = { ...prev.locations };
        delete nextLocations[id];
        return {
          locations: nextLocations,
          general: Object.keys(nextLocations).length > 0 ? prev.general : undefined,
        };
      });
    }
  };

  const handleMoveLocation = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= locations.length) return;
    setLocations((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
    setErrors({ locations: {} });
  };

  const handleQuickFillChip = (locationName: string) => {
    setLocations((prev) => {
      const emptyIdx = prev.findIndex((loc) => !loc.name.trim());
      if (emptyIdx === -1) return prev;
      return prev.map((loc, idx) =>
        idx === emptyIdx ? { ...loc, name: locationName } : loc
      );
    });
    setErrors({ locations: {} });
  };

  const handleUpdateOptions = (patch: Partial<HuntOptions>) => {
    setOptions((prev) => ({ ...prev, ...patch }));
  };

  const handleApplyPreset = (preset: SampleTrail) => {
    const nextLocations: CampusLocationInput[] = preset.locations.map((loc, idx) => ({
      id: `stop-${idx + 1}`,
      name: loc.name,
      detail: loc.detail,
    }));
    const nextOptions: HuntOptions = {
      ...options,
      ...preset.options,
    };
    setLocations(nextLocations);
    setOptions(nextOptions);
    setErrors({ locations: {} });
    void runGeneration(nextLocations, nextOptions, 0);
  };

  const handleLoadSample = () => {
    handleApplyPreset(SAMPLE_TRAILS[0]);
  };

  const handleClearAll = () => {
    setLocations(createEmptyLocations());
    setErrors({ locations: {} });
    setClues(null);
    setNotice(undefined);
    showToast('Cleared all 5 stops.');
  };

  const handleRerhymeOne = (stopNumber: number) => {
    if (!clues) return;
    const loc = locations[stopNumber - 1];
    if (!loc) return;
    setClues((prev) => {
      if (!prev) return prev;
      return prev.map((clue) => {
        if (clue.stopNumber !== stopNumber) return clue;
        return generateSingleClue(loc, stopNumber, options, clue.variantIndex + 1);
      });
    });
    showToast(`Re-rhymed Clue #${stopNumber}.`);
  };

  const handleSaveEdit = (stopNumber: number, lines: string[]) => {
    setClues((prev) => {
      if (!prev) return prev;
      return prev.map((clue) =>
        clue.stopNumber === stopNumber ? { ...clue, lines, isEdited: true } : clue
      );
    });
    showToast(`Saved edits to Clue #${stopNumber}.`);
  };

  const handleCopyAll = async (includeAnswers: boolean) => {
    if (!clues) return;
    const text = formatClueText(clues, options, includeAnswers);
    try {
      await navigator.clipboard.writeText(text);
      showToast(includeAnswers ? 'Copied clues with Organizer Key.' : 'Copied spoiler-free clues!');
    } catch {
      showToast('Clipboard unavailable — use .TXT download instead.');
    }
  };

  const handleCopyOne = async (clue: GeneratedClue) => {
    const text = `CLUE ${clue.stopNumber} OF 5\n${clue.lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied Clue #${clue.stopNumber}.`);
    } catch {
      showToast('Could not access clipboard.');
    }
  };

  const handleDownloadTxt = (includeAnswers: boolean) => {
    if (!clues) return;
    const slug = slugifyFilename(options.title);
    const suffix = includeAnswers ? '-with-key' : '-player-clues';
    downloadTextFile(`${slug}${suffix}.txt`, formatClueText(clues, options, includeAnswers));
    showToast('Downloaded .txt clue sheet.');
  };

  const handleDownloadJson = () => {
    if (!clues) return;
    const slug = slugifyFilename(options.title);
    downloadTextFile(
      `${slug}.json`,
      formatHuntJson(clues, options),
      'application/json;charset=utf-8'
    );
    showToast('Exported .json hunt file.');
  };

  const handleSaveHunt = () => {
    if (!clues) return;
    const now = new Date().toISOString();
    const record: SavedHunt = {
      id: `hunt-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
      options: { ...options },
      locations: locations.map((l) => ({ ...l })),
      clues: clues.map((c) => ({ ...c })),
      source: clueSource,
    };
    const next = [record, ...savedHunts].slice(0, 20);
    setSavedHunts(next);
    persistSavedHunts(next);
    showToast('Saved hunt to your local library.');
  };

  const handleLoadSavedHunt = (hunt: SavedHunt) => {
    setLocations(hunt.locations);
    setOptions(hunt.options);
    setClues(hunt.clues);
    setClueSource(hunt.source);
    setErrors({ locations: {} });
    setNotice(undefined);
    setActiveView('writer');
    showToast(`Opened "${hunt.options.title || 'Saved Hunt'}".`);
  };

  const handleDeleteSavedHunt = (id: string) => {
    const next = savedHunts.filter((h) => h.id !== id);
    setSavedHunts(next);
    persistSavedHunts(next);
    showToast('Removed saved hunt.');
  };

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        savedCount={savedHunts.length}
        onChangeView={setActiveView}
      />

      <main className="main-container">
        {activeView === 'writer' ? (
          <div className="workspace-grid">
            <aside className="workspace-sidebar">
              <RouteBuilder
                locations={locations}
                options={options}
                errors={errors}
                isGenerating={isGenerating}
                engineStatus={engineStatus}
                preferAi={preferAi}
                onTogglePreferAi={setPreferAi}
                onUpdateLocation={handleUpdateLocation}
                onMoveLocation={handleMoveLocation}
                onQuickFillChip={handleQuickFillChip}
                onUpdateOptions={handleUpdateOptions}
                onGenerate={() => void runGeneration(locations, options, variantCounter)}
                onLoadSample={handleLoadSample}
                onClearAll={handleClearAll}
              />
            </aside>

            <div className="workspace-content">
              {clues ? (
                <ClueResults
                  clues={clues}
                  options={options}
                  source={clueSource}
                  notice={notice}
                  isGenerating={isGenerating}
                  onRerhymeOne={handleRerhymeOne}
                  onSaveEdit={handleSaveEdit}
                  onRegenerateAll={() => void runGeneration(locations, options, variantCounter + 1)}
                  onCopyAll={(withKey) => void handleCopyAll(withKey)}
                  onCopyOne={(clue) => void handleCopyOne(clue)}
                  onDownloadTxt={handleDownloadTxt}
                  onDownloadJson={handleDownloadJson}
                  onSaveHunt={handleSaveHunt}
                  onOpenPrint={() => setShowPrintModal(true)}
                  onOpenEnvelope={() => setShowEnvelopeModal(true)}
                />
              ) : (
                <EmptyMapState onSelectPreset={handleApplyPreset} />
              )}
            </div>
          </div>
        ) : (
          <SavedHuntsView
            hunts={savedHunts}
            onLoadHunt={handleLoadSavedHunt}
            onDeleteHunt={handleDeleteSavedHunt}
            onGoToWriter={() => setActiveView('writer')}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>
            <strong>Campus Clue Writer</strong> · Built for freshers’ orientation treasure hunts
          </span>
          <span>Works offline with the built-in rhyme engine · Optional server-side AI supported</span>
        </div>
      </footer>

      {showPrintModal && clues && (
        <PrintSheet
          clues={clues}
          options={options}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {showEnvelopeModal && clues && (
        <EnvelopePreview
          title={options.title}
          clues={clues}
          onClose={() => setShowEnvelopeModal(false)}
        />
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} color="#7bd4a6" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;

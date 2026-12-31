import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Compass,
  Power,
  X,
  Zap,
  Sparkles,
  Layers,
  Minimize2,
  Activity,
} from 'lucide-react';
import GeneratorViewport from './components/GeneratorViewport.jsx';
import SimpleGraphDrawer from './components/SimpleGraphDrawer.jsx';
import { SIMPLE_UI, SIMPLE_PARTS, WORKFLOW_STEPS } from './data/simpleContent.js';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('acgen_lang');
      return saved === 'en' ? 'en' : 'te';
    } catch {
      return 'te';
    }
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const [circuitClosed, setCircuitClosed] = useState(true);
  const [viewMode, setViewMode] = useState('normal'); // 'normal' | 'exploded' | 'cutaway'
  const [selectedId, setSelectedId] = useState(null);
  const [activeStep, setActiveStep] = useState(null);
  const [autoFlow, setAutoFlow] = useState(false);
  const [cameraRequest, setCameraRequest] = useState(null);
  const [showGraph, setShowGraph] = useState(false);
  const [angleRad, setAngleRad] = useState(0.5);

  const angleRef = useRef(0.5);
  const handleAngleUpdate = useCallback(
    (theta) => {
      if (showGraph) setAngleRad(theta);
    },
    [showGraph]
  );
  const ui = SIMPLE_UI[lang] || SIMPLE_UI.te;
  const isExploded = viewMode === 'exploded';

  const handleChangeLang = useCallback((next) => {
    setLang(next);
    try {
      localStorage.setItem('acgen_lang', next);
    } catch {
      // ignore
    }
  }, []);

  const handleToggleExplode = useCallback(() => {
    setAutoFlow(false);
    setViewMode((prev) => {
      const next = prev === 'exploded' ? 'normal' : 'exploded';
      // Pull camera back gently to isometric view so all separated parts fit cleanly
      if (next === 'exploded') {
        setCameraRequest({ preset: 'exploded', ts: Date.now() });
      } else {
        setCameraRequest({ preset: 'iso', ts: Date.now() });
      }
      return next;
    });
  }, []);

  const handleSelectPart = useCallback((partId) => {
    setAutoFlow(false);
    setActiveStep(null);
    setSelectedId(partId);
    setCameraRequest({ componentId: partId, ts: Date.now() });
  }, []);

  const handleClickEmpty = useCallback(() => {
    setSelectedId(null);
  }, []);

  const goToWorkflowStep = useCallback((idx) => {
    const step = WORKFLOW_STEPS[idx];
    if (!step) return;
    setActiveStep(idx);
    setSelectedId(step.componentId);
    setViewMode(step.viewMode);
    setCircuitClosed(step.circuitClosed);
    setIsPlaying(true);
    setCameraRequest({ preset: step.cameraPreset, ts: Date.now() });
  }, []);

  // Auto-play the 6-step workflow smoothly
  useEffect(() => {
    if (!autoFlow) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        const nextIdx = prev === null ? 0 : (prev + 1) % WORKFLOW_STEPS.length;
        const step = WORKFLOW_STEPS[nextIdx];
        setSelectedId(step.componentId);
        setViewMode(step.viewMode);
        setCircuitClosed(step.circuitClosed);
        setCameraRequest({ preset: step.cameraPreset, ts: Date.now() });
        return nextIdx;
      });
    }, 3600);
    return () => clearInterval(timer);
  }, [autoFlow]);

  const toggleAutoFlow = () => {
    if (autoFlow) {
      setAutoFlow(false);
    } else {
      setAutoFlow(true);
      goToWorkflowStep(0);
    }
  };

  const selectedPart = selectedId ? SIMPLE_PARTS[selectedId] : null;
  const selectedText = selectedPart ? selectedPart[lang] || selectedPart.te : null;
  const currentStep = activeStep !== null ? WORKFLOW_STEPS[activeStep] : null;

  return (
    <div className={`simple-studio ${lang === 'te' ? 'lang-te' : 'lang-en'}`}>
      {/* SLIM CLEAN TOP BAR */}
      <header className="studio-topbar">
        <div className="studio-brand">
          <span className="studio-logo">
            <Zap size={17} />
          </span>
          <strong>{ui.title}</strong>
        </div>

        <div className="studio-controls">
          <button
            className="s-btn primary"
            onClick={() => setIsPlaying((p) => !p)}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? ui.pause : ui.play}</span>
          </button>

          {/* Prominent Split / Attach Parts Toggle */}
          <button
            className={`s-btn explode-btn ${isExploded ? 'exploded' : ''}`}
            onClick={handleToggleExplode}
          >
            {isExploded ? <Minimize2 size={15} /> : <Layers size={15} />}
            <span>{isExploded ? ui.attachParts : ui.splitParts}</span>
          </button>

          <button
            className="s-btn"
            onClick={() => setCameraRequest({ preset: 'front', ts: Date.now() })}
          >
            {ui.front}
          </button>
          <button
            className="s-btn"
            onClick={() => setCameraRequest({ preset: 'back', ts: Date.now() })}
          >
            {ui.back}
          </button>
          <button
            className="s-btn accent"
            onClick={() => {
              setAutoFlow(false);
              setViewMode('normal');
              setCameraRequest({ action: 'tour', ts: Date.now() });
            }}
          >
            <Compass size={15} />
            <span>{ui.tour}</span>
          </button>
          <button
            className={`s-btn graph-btn ${showGraph ? 'active' : ''}`}
            onClick={() => {
              setAngleRad(angleRef.current);
              setShowGraph((g) => !g);
            }}
          >
            <Activity size={15} />
            <span>{ui.graphBtn}</span>
          </button>
          <button
            className={`s-btn switch ${circuitClosed ? 'on' : 'off'}`}
            onClick={() => setCircuitClosed((c) => !c)}
          >
            <Power size={14} />
            <span>{circuitClosed ? ui.switchOn : ui.switchOff}</span>
          </button>
          <button
            className="s-btn icon"
            onClick={() => {
              setAutoFlow(false);
              setActiveStep(null);
              setSelectedId(null);
              setViewMode('normal');
              setCameraRequest({ preset: 'iso', ts: Date.now() });
            }}
            title={ui.reset}
            aria-label={ui.reset}
          >
            <RotateCcw size={15} />
          </button>
        </div>

        {/* Simple Language Switcher: తెలుగు | EN */}
        <div className="lang-switch" role="group" aria-label="Language toggle">
          <button
            className={`lang-btn ${lang === 'te' ? 'active' : ''}`}
            onClick={() => handleChangeLang('te')}
          >
            తెలుగు
          </button>
          <button
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            onClick={() => handleChangeLang('en')}
          >
            EN
          </button>
        </div>
      </header>

      {/* FULL-SCREEN 3D VIDEO STAGE */}
      <main className="studio-stage">
        <GeneratorViewport
          selectedId={selectedId}
          onSelectComponent={handleSelectPart}
          onClickEmpty={handleClickEmpty}
          isPlaying={isPlaying}
          speed={1.0}
          circuitClosed={circuitClosed}
          onToggleCircuit={() => setCircuitClosed((c) => !c)}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          cameraRequest={cameraRequest}
          angleRef={angleRef}
          onAngleUpdate={handleAngleUpdate}
          minimalMode
          lang={lang}
        />

        {!selectedPart && !currentStep && (
          <div className="stage-hint">
            <Sparkles size={14} /> {ui.hint}
          </div>
        )}

        {/* Quick N / S / Coil / Ring / Brush / Bulb tap pills */}
        <div className="quick-tap-dock">
          {['north_pole', 'south_pole', 'copper_coil', 'slip_ring_1', 'carbon_brush_1', 'bulb'].map((pid) => {
            const p = SIMPLE_PARTS[pid];
            if (!p) return null;
            const short =
              pid === 'north_pole'
                ? 'N'
                : pid === 'south_pole'
                  ? 'S'
                  : pid === 'copper_coil'
                    ? lang === 'te' ? 'కాయిల్' : 'Coil'
                    : pid === 'slip_ring_1'
                      ? lang === 'te' ? 'రింగ్' : 'Ring'
                      : pid === 'carbon_brush_1'
                        ? lang === 'te' ? 'బ్రష్' : 'Brush'
                        : lang === 'te' ? 'బల్బ్' : 'Bulb';
            return (
              <button
                key={pid}
                className={`qt-pill ${selectedId === pid ? 'active' : ''}`}
                onClick={() => handleSelectPart(pid)}
              >
                <span className="qt-dot" style={{ background: p.color }} />
                {short}
              </button>
            );
          })}
        </div>

        {/* CLEAN FLOATING POPUP CARD — ONLY Name, Why?, What does it do? */}
        {selectedPart && selectedText && (
          <aside className="float-part-card" role="dialog" aria-live="polite">
            <div className="fpc-head">
              <div className="fpc-title-wrap">
                <span className="fpc-dot" style={{ background: selectedPart.color }} />
                <h2>{selectedText.name}</h2>
              </div>
              <button
                className="fpc-close"
                onClick={() => {
                  setSelectedId(null);
                  setActiveStep(null);
                  setAutoFlow(false);
                }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="fpc-block why">
              <span className="fpc-label">{ui.whyLabel}</span>
              <p>{selectedText.why}</p>
            </div>

            <div className="fpc-block what">
              <span className="fpc-label">{ui.whatLabel}</span>
              <p>{selectedText.what}</p>
            </div>
          </aside>
        )}

        {/* OPTIONAL LIVE AC WAVE GRAPH DRAWER (opens only when Graph is clicked) */}
        {showGraph && (
          <SimpleGraphDrawer
            angleRad={angleRad}
            circuitClosed={circuitClosed}
            lang={lang}
            onClose={() => setShowGraph(false)}
          />
        )}

        {/* MOVIE-STYLE 1-LINE WORKFLOW SUBTITLE */}
        {currentStep && (
          <div className="video-subtitle">
            {currentStep[lang].caption}
          </div>
        )}
      </main>

      {/* CLEAN BOTTOM 6-STEP WORKFLOW BAR */}
      <footer className="workflow-bar">
        <button
          className={`wf-play-btn ${autoFlow ? 'active' : ''}`}
          onClick={toggleAutoFlow}
        >
          {autoFlow ? <Pause size={15} /> : <Play size={15} />}
          <span>{autoFlow ? ui.stopFlow : ui.autoFlow}</span>
        </button>

        <div className="wf-steps-track">
          {WORKFLOW_STEPS.map((st, idx) => (
            <button
              key={st.step}
              className={`wf-step-btn ${activeStep === idx ? 'active' : ''}`}
              onClick={() => {
                setAutoFlow(false);
                goToWorkflowStep(idx);
              }}
            >
              {st[lang].short}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}

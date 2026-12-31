import React from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, CheckCircle2 } from 'lucide-react';
import { WORKING_STAGES } from '../data/stagesData.js';
import GeneratorViewport from './GeneratorViewport.jsx';
import WaveformChart from './WaveformChart.jsx';

export default function WorkingAnimationView({
  stageIndex,
  onSelectStage,
  selectedId,
  onSelectComponent,
  isPlaying,
  onTogglePlay,
  onReplay,
  speed,
  circuitClosed,
  onToggleCircuit,
  viewMode,
  onChangeViewMode,
  cameraRequest,
  angleRad,
  angleRef,
  onAngleUpdate,
  lang = 'en',
}) {
  const stage = WORKING_STAGES[stageIndex] || WORKING_STAGES[0];

  return (
    <main className="working-page">
      <div className="working-header">
        <div>
          <span className="panel-eyebrow">Step-by-Step Physics Process</span>
          <h1>HOW DOES AN AC GENERATOR WORK?</h1>
        </div>
        <div className="working-nav">
          <button
            className="g-btn"
            onClick={() => onSelectStage(Math.max(0, stageIndex - 1))}
            disabled={stageIndex === 0}
          >
            <ChevronLeft size={15} /> Prev Stage
          </button>
          <button className="g-btn primary" onClick={onTogglePlay}>
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            className="g-btn"
            onClick={() => onSelectStage(Math.min(WORKING_STAGES.length - 1, stageIndex + 1))}
            disabled={stageIndex === WORKING_STAGES.length - 1}
          >
            Next Stage <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* 8-Stage Pills */}
      <div className="stage-strip">
        {WORKING_STAGES.map((st, idx) => (
          <button
            key={st.step}
            className={`stage-pill ${idx === stageIndex ? 'active' : ''}`}
            onClick={() => onSelectStage(idx)}
          >
            <span className="st-num">{st.step}</span>
            <span className="st-title">{st.title}</span>
          </button>
        ))}
      </div>

      {/* Main Split: 3D Live Viewport + Stage Explanation & Synchronized Wave */}
      <div className="working-layout">
        <div className="working-3d-col">
          <GeneratorViewport
            selectedId={selectedId}
            onSelectComponent={onSelectComponent}
            isPlaying={isPlaying}
            speed={speed}
            circuitClosed={circuitClosed}
            onToggleCircuit={onToggleCircuit}
            viewMode={viewMode}
            onChangeViewMode={onChangeViewMode}
            cameraRequest={cameraRequest}
            angleRef={angleRef}
            onAngleUpdate={onAngleUpdate}
            compact
            lang={lang}
          />
          <WaveformChart
            angleRad={angleRad}
            isPlaying={isPlaying}
            circuitClosed={circuitClosed}
            onTogglePlay={onTogglePlay}
            onReplay={onReplay}
            lang={lang}
          />
        </div>

        <aside className="working-info-col">
          <div className="stage-detail-card">
            <span className="stage-step-label">Stage {stage.step} of 8</span>
            <h2>{stage.title}</h2>
            <div className="stage-formula-badge">{stage.badge}</div>
            <p className="stage-summary">{stage.summary}</p>
            <div className="stage-takeaway">
              <CheckCircle2 size={16} />
              <span>{stage.keyTakeaway}</span>
            </div>
          </div>

          <div className="science-box">
            <h3>Key Science Reminders</h3>
            <ul>
              <li>Uses <strong>two continuous slip rings</strong> (NOT a DC split-ring commutator).</li>
              <li>Energy is converted: <strong>Mechanical → Electrical → Light & Heat</strong>.</li>
              <li>Induced current direction reverses after every <strong>180° half rotation</strong>.</li>
              <li>Coil rotation, current direction pulses, galvanometer needle, and sine wave stay <strong>100% synchronized</strong>.</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}

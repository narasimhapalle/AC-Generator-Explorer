import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { getHalfCycleInfo } from '../animations/componentAnimations.js';
import { UI_TEXT } from '../data/translations.js';

export default function WaveformChart({
  angleRad,
  isPlaying,
  circuitClosed,
  onTogglePlay,
  onReplay,
  expanded = false,
  lang = 'en',
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;
  const deg = (((angleRad * 180) / Math.PI) % 360 + 360) % 360;
  const emf = Math.sin(angleRad);
  const info = getHalfCycleInfo(angleRad);

  const phaseText =
    info.polarity === 'positive'
      ? t.wfPosHalf
      : info.polarity === 'negative'
        ? t.wfNegHalf
        : t.wfZero;

  const dirText =
    info.polarity === 'positive'
      ? t.wfDirPos
      : info.polarity === 'negative'
        ? t.wfDirNeg
        : t.wfDirZero;

  const W = expanded ? 760 : 540;
  const H = expanded ? 260 : 152;
  const padL = 52;
  const padR = 24;
  const padT = 22;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const midY = padT + plotH / 2;
  const amp = plotH * 0.41;

  const wavePts = [];
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    const x = padL + (i / 120) * plotW;
    const y = midY - Math.sin(a) * amp;
    wavePts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const fullPath = wavePts.join(' ');

  const progSteps = Math.max(2, Math.round((deg / 360) * 120));
  const posPts = [];
  const negPts = [];
  for (let i = 0; i <= progSteps; i++) {
    const a = (i / 120) * Math.PI * 2;
    const x = padL + (i / 120) * plotW;
    const y = midY - Math.sin(a) * amp;
    if (a <= Math.PI) {
      posPts.push(`${posPts.length === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    } else {
      if (negPts.length === 0) {
        negPts.push(`M${(padL + plotW * 0.5).toFixed(1)},${midY.toFixed(1)}`);
      }
      negPts.push(`L${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }

  const posFill = `${posPts.join(' ')} L${(padL + Math.min(deg / 360, 0.5) * plotW).toFixed(1)},${midY.toFixed(1)} L${padL},${midY.toFixed(1)} Z`;
  const negFill =
    negPts.length > 1
      ? `${negPts.join(' ')} L${(padL + (deg / 360) * plotW).toFixed(1)},${midY.toFixed(1)} L${(padL + plotW * 0.5).toFixed(1)},${midY.toFixed(1)} Z`
      : '';

  const curX = padL + (deg / 360) * plotW;
  const curY = midY - emf * amp;

  return (
    <div className={`waveform-box ${expanded ? 'expanded' : ''}`}>
      <div className="wf-header">
        <div>
          <span className="wf-title">{t.wfTitle}</span>
          <span className="wf-sub">
            {t.wfSub} · <strong style={{ color: info.color }}>{phaseText}</strong>
          </span>
        </div>
        <div className="wf-controls">
          <span className={`wf-dir-badge ${circuitClosed ? info.polarity : 'neutral'}`}>
            {circuitClosed ? `${t.wfCurrent}: ${dirText}` : t.wfOpen}
          </span>
          <button className="wf-btn" onClick={onTogglePlay} title={isPlaying ? t.pause : t.play}>
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button className="wf-btn" onClick={onReplay} title={t.replay}>
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <svg className="wf-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Synchronized AC EMF Sine Wave">
        <rect x={padL} y={padT} width={plotW / 2} height={plotH / 2} fill="rgba(34,197,94,0.06)" />
        <rect x={padL + plotW / 2} y={midY} width={plotW / 2} height={plotH / 2} fill="rgba(56,189,248,0.06)" />
        <line x1={padL} y1={midY - amp} x2={W - padR} y2={midY - amp} stroke="#1e355c" strokeDasharray="4 4" />
        <line x1={padL} y1={midY + amp} x2={W - padR} y2={midY + amp} stroke="#1e355c" strokeDasharray="4 4" />
        <line x1={padL} y1={midY} x2={W - padR} y2={midY} stroke="#476591" strokeWidth="1.5" />
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#476591" strokeWidth="1.5" />
        {[0, 0.5, 1].map((frac, idx) => (
          <circle key={idx} cx={padL + frac * plotW} cy={midY} r="3.2" fill="#0b1630" stroke="#94a3b8" strokeWidth="1.5" />
        ))}
        {posPts.length > 1 && <path d={posFill} fill="rgba(34,197,94,0.18)" />}
        {negFill && <path d={negFill} fill="rgba(56,189,248,0.18)" />}
        <path d={fullPath} fill="none" stroke="rgba(148,163,184,0.28)" strokeWidth="2" />
        {posPts.length > 1 && <path d={posPts.join(' ')} fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />}
        {negPts.length > 1 && <path d={negPts.join(' ')} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />}
        <line x1={curX} y1={padT} x2={curX} y2={H - padB} stroke="#facc15" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1={curX} y1={midY} x2={curX} y2={curY} stroke={info.color} strokeWidth="2" />
        <circle cx={curX} cy={curY} r="7" fill="rgba(250,204,21,0.28)" />
        <circle cx={curX} cy={curY} r="4.2" fill="#facc15" stroke="#071022" strokeWidth="1.5" />
        <text x={padL - 8} y={midY - amp + 4} textAnchor="end" className="wf-label">+εₘₐₓ</text>
        <text x={padL - 8} y={midY + 4} textAnchor="end" className="wf-label">0</text>
        <text x={padL - 8} y={midY + amp + 4} textAnchor="end" className="wf-label">−εₘₐₓ</text>
        <text x={padL} y={H - 9} textAnchor="middle" className="wf-label">0°</text>
        <text x={padL + plotW * 0.25} y={H - 9} textAnchor="middle" className="wf-label">90°</text>
        <text x={padL + plotW * 0.5} y={H - 9} textAnchor="middle" className="wf-label">180°</text>
        <text x={padL + plotW * 0.75} y={H - 9} textAnchor="middle" className="wf-label">270°</text>
        <text x={padL + plotW} y={H - 9} textAnchor="middle" className="wf-label">360°</text>
        {expanded && (
          <>
            <text x={padL + plotW * 0.25} y={padT + 14} textAnchor="middle" className="wf-zone pos">{t.wfPosHalf}</text>
            <text x={padL + plotW * 0.75} y={H - padB - 10} textAnchor="middle" className="wf-zone neg">{t.wfNegHalf}</text>
          </>
        )}
      </svg>

      <div className="wf-note">{t.wfNote}</div>
    </div>
  );
}

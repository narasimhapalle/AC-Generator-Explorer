import React from 'react';
import { Play, Pause, RotateCcw, Gauge, Turtle } from 'lucide-react';
import { getComponentById, COMPONENTS_DATA } from '../data/componentsData.js';
import { ANIMATION_TITLES, getHalfCycleInfo } from '../animations/componentAnimations.js';
import { UI_TEXT, getLocalizedPart } from '../data/translations.js';

function renderComponentDiagram(id, angleRad, circuitClosed) {
  const deg = (((angleRad * 180) / Math.PI) % 360 + 360) % 360;
  const emf = Math.sin(angleRad);
  const cosA = Math.cos(angleRad);
  const pulse = deg / 360;
  const flowPos = emf >= 0;
  const activeColor = !circuitClosed ? '#64748b' : flowPos ? '#22c55e' : '#38bdf8';

  const shift = (phaseOffset = 0) => ((pulse * 2 + phaseOffset) % 1) * 146;

  switch (id) {
    case 'north_pole':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <rect x="20" y="34" width="68" height="142" rx="10" fill="#dc2626" stroke="#fca5a5" strokeWidth="2" />
          <text x="54" y="114" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="800">N</text>
          <rect x="220" y="34" width="40" height="142" rx="8" fill="#1d4ed8" opacity="0.45" />
          <text x="240" y="112" textAnchor="middle" fill="#bfdbfe" fontSize="24" fontWeight="700">S</text>
          {[58, 88, 118, 148].map((y, idx) => {
            const x = 94 + (shift(idx * 0.18) / 146) * 116;
            return (
              <g key={y}>
                <line x1="92" y1={y} x2="218" y2={y} stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="7 5" opacity="0.6" />
                <polygon points={`${x + 8},${y} ${x - 4},${y - 5} ${x - 4},${y + 5}`} fill="#22d3ee" />
              </g>
            );
          })}
          <text x="154" y="24" textAnchor="middle" className="svg-cap">Field lines emerge from N → S</text>
          <text x="154" y="196" textAnchor="middle" className="svg-sub">Stationary North Pole</text>
        </svg>
      );

    case 'south_pole':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <rect x="20" y="34" width="40" height="142" rx="8" fill="#dc2626" opacity="0.45" />
          <text x="40" y="112" textAnchor="middle" fill="#fecaca" fontSize="24" fontWeight="700">N</text>
          <rect x="192" y="34" width="68" height="142" rx="10" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
          <text x="226" y="114" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="800">S</text>
          {[58, 88, 118, 148].map((y, idx) => {
            const x = 66 + (shift(idx * 0.21) / 146) * 118;
            return (
              <g key={y}>
                <line x1="62" y1={y} x2="188" y2={y} stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="7 5" opacity="0.65" />
                <polygon points={`${x + 8},${y} ${x - 4},${y - 5} ${x - 4},${y + 5}`} fill="#38bdf8" />
              </g>
            );
          })}
          <text x="128" y="24" textAnchor="middle" className="svg-cap">Field lines enter South Pole (S)</text>
          <text x="128" y="196" textAnchor="middle" className="svg-sub">Completes magnetic gap</text>
        </svg>
      );

    case 'magnetic_field':
    case 'magnetic_field_lines':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <rect x="12" y="36" width="44" height="138" rx="8" fill="#dc2626" />
          <text x="34" y="114" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="800">N</text>
          <rect x="224" y="36" width="44" height="138" rx="8" fill="#2563eb" />
          <text x="246" y="114" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="800">S</text>
          <rect x="58" y="38" width="164" height="134" rx="10" fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.35)" />
          {[-46, -22, 0, 22, 46].map((dy, i) => {
            const y = 105 + dy;
            const bow = dy * 0.22;
            const t = (pulse * 2 + i * 0.14) % 1;
            const ax = 66 + t * 144;
            const ay = y + Math.sin(t * Math.PI) * bow;
            return (
              <g key={i}>
                <path d={`M58,${y} Q140,${y + bow * 2} 222,${y}`} fill="none" stroke="#22d3ee" strokeWidth="2.2" opacity="0.75" />
                <polygon points={`${ax + 7},${ay} ${ax - 4},${ay - 4.5} ${ax - 4},${ay + 4.5}`} fill="#7dd3fc" />
              </g>
            );
          })}
          <line x1={140 - cosA * 38} y1={105 - emf * 38} x2={140 + cosA * 38} y2={105 + emf * 38} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <circle cx={140 - cosA * 38} cy={105 - emf * 38} r="5.5" fill="#fb923c" />
          <circle cx={140 + cosA * 38} cy={105 + emf * 38} r="5.5" fill="#fbbf24" />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">Flux Φ ∝ cos(θ) · EMF ∝ sin(θ)</text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">Uniform Field (N → S) · θ = {Math.round(deg)}°</text>
        </svg>
      );

    case 'copper_coil': {
      const halfW = 54 * cosA;
      const sideY1 = 104 - emf * 46;
      const sideY2 = 104 + emf * 46;
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <rect x="14" y="42" width="32" height="126" rx="6" fill="#dc2626" opacity="0.85" />
          <text x="30" y="112" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">N</text>
          <rect x="234" y="42" width="32" height="126" rx="6" fill="#2563eb" opacity="0.85" />
          <text x="250" y="112" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">S</text>
          {[68, 104, 140].map((y) => (
            <line key={y} x1="48" y1={y} x2="232" y2={y} stroke="rgba(56,189,248,0.28)" strokeWidth="2" strokeDasharray="5 5" />
          ))}
          <polygon
            points={`${140 - halfW},${sideY1 - 16} ${140 + halfW},${sideY2 - 16} ${140 + halfW},${sideY2 + 16} ${140 - halfW},${sideY1 + 16}`}
            fill="rgba(230,126,62,0.18)"
            stroke="#e67e3e"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx={140 - halfW} cy={sideY1} r="8" fill="#fb923c" stroke="#fff" strokeWidth="1.5" />
          <text x={140 - halfW} y={sideY1 + 3} textAnchor="middle" fill="#071022" fontSize="8" fontWeight="800">AB</text>
          <circle cx={140 + halfW} cy={sideY2} r="8" fill="#fbbf24" stroke="#fff" strokeWidth="1.5" />
          <text x={140 + halfW} y={sideY2 + 3} textAnchor="middle" fill="#071022" fontSize="8" fontWeight="800">CD</text>
          <circle cx="140" cy="104" r="4" fill="#cbd5e1" />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">
            {Math.abs(emf) < 0.12 ? 'Zero Crossing (No EMF)' : flowPos ? 'AB Up · CD Down (+ Half)' : 'AB Down · CD Up (− Half)'}
          </text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">
            θ = {Math.round(deg)}° · EMF {emf >= 0 ? '+' : '−'}{Math.abs(emf * 100).toFixed(0)}%
          </text>
        </svg>
      );
    }

    case 'armature':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <g transform={`translate(140 105) rotate(${deg})`}>
            <rect x="-56" y="-14" width="112" height="28" rx="6" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="-56" y="-28" width="14" height="56" rx="5" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="42" y="-28" width="14" height="56" rx="5" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="-40" y="-24" width="22" height="48" rx="4" fill="#e67e3e" />
            <rect x="18" y="-24" width="22" height="48" rx="4" fill="#e67e3e" />
            <circle cx="0" cy="0" r="10" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
          </g>
          <text x="140" y="24" textAnchor="middle" className="svg-cap">Laminated Soft-Iron Core</text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">Holds coil & concentrates flux</text>
        </svg>
      );

    case 'rotating_shaft':
    case 'mechanical_crank':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <g transform={`translate(140 104) rotate(${deg})`}>
            <circle cx="0" cy="0" r="56" fill="none" stroke="#94a3b8" strokeWidth="10" />
            <circle cx="0" cy="0" r="56" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="12 6" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line key={a} x1="0" y1="0" x2={Math.cos((a * Math.PI) / 180) * 52} y2={Math.sin((a * Math.PI) / 180) * 52} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
            ))}
            <line x1="0" y1="0" x2="0" y2="-46" stroke="#f8fafc" strokeWidth="7" strokeLinecap="round" />
            <circle cx="0" cy="-46" r="10" fill="#92400e" stroke="#fbbf24" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="11" fill="#334155" stroke="#e2e8f0" strokeWidth="2" />
          </g>
          <path d="M210,70 A72,72 0 0,1 210,138" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="210,144 203,132 217,132" fill="#facc15" />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">
            {id === 'mechanical_crank' ? 'Mechanical Energy → Rotation' : 'Shaft Transfers Torque to Coil'}
          </text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">θ = {Math.round(deg)}°</text>
        </svg>
      );

    case 'slip_ring_1':
    case 'slip_ring_2': {
      const isR1 = id === 'slip_ring_1';
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <g transform={`translate(140 105) rotate(${deg})`}>
            <circle cx="0" cy="0" r="52" fill="none" stroke={isR1 ? '#eab308' : '#f59e0b'} strokeWidth="18" />
            <circle cx="0" cy="0" r="41" fill="none" stroke="#1e293b" strokeWidth="8" />
            <circle cx="0" cy="0" r="22" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
            <circle cx="52" cy="0" r="6" fill="#fef08a" stroke="#071022" strokeWidth="2" />
            <line x1="22" y1="0" x2="46" y2="0" stroke={isR1 ? '#fb923c' : '#fbbf24'} strokeWidth="4" />
          </g>
          <rect x={isR1 ? 52 : 200} y="92" width="28" height="26" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <line x1={isR1 ? 26 : 228} y1="105" x2={isR1 ? 52 : 254} y2="105" stroke={activeColor} strokeWidth="4" />
          <text x={isR1 ? 66 : 214} y="82" textAnchor="middle" className="svg-sub">{isR1 ? 'B₁' : 'B₂'}</text>
          <text x="140" y="24" textAnchor="middle" className="svg-cap">
            {isR1 ? 'Slip Ring R₁ (Continuous)' : 'Slip Ring R₂ (Insulated)'}
          </text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">
            {isR1 ? 'Lead A stays fixed to R₁' : 'Lead B connects only to R₂'}
          </text>
        </svg>
      );
    }

    case 'carbon_brush_1':
    case 'carbon_brush_2': {
      const isB1 = id === 'carbon_brush_1';
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <g transform={`translate(${isB1 ? 186 : 94} 105) rotate(${deg})`}>
            <circle cx="0" cy="0" r="46" fill="none" stroke={isB1 ? '#eab308' : '#f59e0b'} strokeWidth="14" />
            <circle cx="46" cy="0" r="5" fill="#fff" />
            <circle cx="-46" cy="0" r="5" fill="#fff" />
            <circle cx="0" cy="0" r="18" fill="#64748b" />
          </g>
          <rect x={isB1 ? 104 : 140} y="88" width="36" height="34" rx="3" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <text x={isB1 ? 122 : 158} y="109" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">{isB1 ? 'B₁' : 'B₂'}</text>
          <path
            d={isB1 ? 'M64,105 L72,94 L80,116 L88,94 L96,116 L104,105' : 'M176,105 L184,94 L192,116 L200,94 L208,116 L216,105'}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3"
          />
          <rect x={isB1 ? 48 : 216} y="82" width="16" height="46" rx="3" fill="#eab308" />
          {circuitClosed && Math.abs(emf) > 0.1 && (
            <line x1={isB1 ? 20 : 260} y1="152" x2={isB1 ? 115 : 165} y2="152" stroke={activeColor} strokeWidth="4" strokeDasharray="6 4" />
          )}
          <text x="140" y="24" textAnchor="middle" className="svg-cap">Stationary Graphite Brush</text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">Slides gently on {isB1 ? 'R₁' : 'R₂'}</text>
        </svg>
      );
    }

    case 'bearings':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <circle cx="140" cy="104" r="62" fill="none" stroke="#475569" strokeWidth="14" />
          <circle cx="140" cy="104" r="24" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="3" />
          <g transform={`translate(140 104) rotate(${deg * 0.5})`}>
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 43} cy={Math.sin((a * Math.PI) / 180) * 43} r="8.5" fill="#e2e8f0" stroke="#334155" strokeWidth="1.5" />
            ))}
          </g>
          <g transform={`translate(140 104) rotate(${deg})`}>
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#0f172a" strokeWidth="3" />
          </g>
          <text x="140" y="24" textAnchor="middle" className="svg-cap">Rolling Balls Reduce Friction</text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">Keeps shaft centered</text>
        </svg>
      );

    case 'supporting_frame':
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <rect x="28" y="138" width="224" height="24" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <rect x="44" y="162" width="28" height="12" rx="4" fill="#0f172a" stroke="#475569" />
          <rect x="208" y="162" width="28" height="12" rx="4" fill="#0f172a" stroke="#475569" />
          <rect x="46" y="76" width="46" height="62" rx="4" fill="#dc2626" opacity="0.9" />
          <rect x="188" y="76" width="46" height="62" rx="4" fill="#2563eb" opacity="0.9" />
          <rect x="128" y="92" width="24" height="46" rx="3" fill="#94a3b8" />
          <circle cx="140" cy="100" r="14" fill="none" stroke="#f59e0b" strokeWidth="4" transform={`rotate(${deg} 140 100)`} />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">Rigid Base & Alignment</text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">Reduces vibrations</text>
        </svg>
      );

    case 'output_terminals':
    case 'connecting_wires':
    case 'external_circuit': {
      const needleAng = circuitClosed ? emf * 40 : 0;
      const offsetDash = circuitClosed ? (flowPos ? -deg * 0.6 : deg * 0.6) : 0;
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          <path d="M48,148 L48,66 L232,66 L232,148 L156,148 M124,148 L48,148" fill="none" stroke="#334155" strokeWidth="8" strokeLinejoin="round" />
          {circuitClosed && (
            <path d="M48,148 L48,66 L232,66 L232,148 L48,148" fill="none" stroke={activeColor} strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={offsetDash} strokeLinejoin="round" />
          )}
          <circle cx="48" cy="106" r="11" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
          <text x="48" y="110" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">A</text>
          <circle cx="232" cy="106" r="11" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
          <text x="232" y="110" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">B</text>
          <circle cx="124" cy="148" r="4" fill="#eab308" />
          <circle cx="156" cy="148" r="4" fill="#eab308" />
          <line x1="124" y1="148" x2={circuitClosed ? 156 : 152} y2={circuitClosed ? 148 : 126} stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="42" width="64" height="46" rx="8" fill="#f1f5f9" stroke="#334155" strokeWidth="2.5" />
          <text x="118" y="60" fill="#2563eb" fontSize="10" fontWeight="800">−</text>
          <text x="140" y="56" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">0</text>
          <text x="162" y="60" textAnchor="end" fill="#dc2626" fontSize="10" fontWeight="800">+</text>
          <g transform={`translate(140 80) rotate(${needleAng})`}>
            <line x1="0" y1="0" x2="0" y2="-24" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="140" cy="80" r="3.5" fill="#0f172a" />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">
            {circuitClosed ? (flowPos ? 'Flow: A → B (+)' : 'Flow: B → A (−)') : 'Open Circuit · No Flow'}
          </text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">
            Switch: {circuitClosed ? 'CLOSED' : 'OPEN'}
          </text>
        </svg>
      );
    }

    case 'bulb':
    default: {
      const glow = circuitClosed ? 0.16 + 0.84 * (emf * emf) : 0;
      return (
        <svg viewBox="0 0 280 210" className="anim-svg">
          {circuitClosed && (
            <circle cx="140" cy="92" r={42 + glow * 34} fill="rgba(250,204,21,0.28)" opacity={glow} />
          )}
          <circle cx="140" cy="92" r="38" fill={circuitClosed ? `rgba(254,240,138,${0.18 + glow * 0.55})` : 'rgba(148,163,184,0.12)'} stroke={circuitClosed ? '#fde047' : '#64748b'} strokeWidth="2.5" />
          <path d="M126,120 L126,96 Q132,78 136,96 Q140,78 144,96 Q148,78 154,96 L154,120" fill="none" stroke={circuitClosed ? '#fef08a' : '#475569'} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="122" y="128" width="36" height="24" rx="5" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
          <line x1="122" y1="136" x2="158" y2="136" stroke="#92400e" strokeWidth="2" />
          <line x1="122" y1="144" x2="158" y2="144" stroke="#92400e" strokeWidth="2" />
          <text x="140" y="24" textAnchor="middle" className="svg-cap">
            {circuitClosed ? 'Electrical → Light & Heat' : 'Bulb OFF (Open)'}
          </text>
          <text x="140" y="196" textAnchor="middle" className="svg-sub">
            {circuitClosed ? 'Glows in both AC halves' : 'Close switch to light bulb'}
          </text>
        </svg>
      );
    }
  }
}

export default function LeftAnimationPanel({
  selectedId,
  onSelectComponent,
  angleRad,
  isPlaying,
  speed,
  circuitClosed,
  onTogglePlay,
  onReplay,
  onSetSpeed,
  lang = 'en',
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;
  const comp = getComponentById(selectedId);
  const loc = getLocalizedPart(comp, lang);
  const title = lang === 'te' ? loc.name : ANIMATION_TITLES[selectedId] || comp.name;
  const cycle = getHalfCycleInfo(angleRad);
  const phaseLabel =
    cycle.polarity === 'positive'
      ? t.wfPosHalf
      : cycle.polarity === 'negative'
        ? t.wfNegHalf
        : t.wfZero;

  return (
    <aside className="panel left-panel">
      <div className="panel-header">
        <div>
          <div className="panel-eyebrow">{t.leftEyebrow}</div>
          <h2 className="panel-title">{title}</h2>
        </div>
      </div>

      <div className="anim-stage">
        {renderComponentDiagram(selectedId, angleRad, circuitClosed)}
        <div className="anim-phase-bar">
          <span className={`phase-pill ${circuitClosed ? cycle.polarity : 'neutral'}`}>
            {phaseLabel}
          </span>
          <span className="phase-deg">{Math.round(cycle.deg)}°</span>
        </div>
      </div>

      <div className="anim-controls">
        <button className="ctrl-btn primary" onClick={onTogglePlay}>
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          {isPlaying ? t.pause : t.play}
        </button>
        <button className="ctrl-btn" onClick={onReplay}>
          <RotateCcw size={14} /> {t.replay}
        </button>
        <button className={`ctrl-btn ${speed < 0.8 ? 'active' : ''}`} onClick={() => onSetSpeed(0.35)}>
          <Turtle size={14} /> {t.slow}
        </button>
        <button className={`ctrl-btn ${speed >= 0.8 ? 'active' : ''}`} onClick={() => onSetSpeed(1.0)}>
          <Gauge size={14} /> {t.normalSpeed}
        </button>
      </div>

      <div className="quick-list-wrap">
        <div className="quick-list-head">{t.selectPartHead}</div>
        <div className="quick-list">
          {COMPONENTS_DATA.map((item) => {
            const il = getLocalizedPart(item, lang);
            return (
              <button
                key={item.id}
                className={`quick-chip ${item.id === selectedId ? 'active' : ''}`}
                onClick={() => onSelectComponent(item.id)}
              >
                <span className="chip-dot" style={{ background: item.color }} />
                {il.name}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

import React from 'react';
import { X, Activity } from 'lucide-react';

export default function SimpleGraphDrawer({
  angleRad,
  circuitClosed,
  lang = 'te',
  onClose,
}) {
  const deg = (((angleRad * 180) / Math.PI) % 360 + 360) % 360;
  const emf = Math.sin(angleRad);

  const isZero = deg < 8 || deg > 352 || (deg > 172 && deg < 188);
  const isPos = !isZero && deg < 180;
  const isNeg = !isZero && deg >= 180;

  const isTe = lang === 'te';

  // Build smooth sine wave SVG (0° -> 360°)
  const W = 380;
  const H = 132;
  const padL = 32;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const midY = padT + (H - padT - padB) / 2;
  const amp = (H - padT - padB) * 0.42;

  const templatePts = [];
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const x = padL + (i / 90) * plotW;
    const y = midY - Math.sin(a) * amp;
    templatePts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const progSteps = Math.max(2, Math.round((deg / 360) * 90));
  const posPts = [];
  const negPts = [];
  for (let i = 0; i <= progSteps; i++) {
    const a = (i / 90) * Math.PI * 2;
    const x = padL + (i / 90) * plotW;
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

  const curX = padL + (deg / 360) * plotW;
  const curY = midY - emf * amp;
  const dotColor = isZero ? '#cbd5e1' : isPos ? '#22c55e' : '#38bdf8';

  // Super simple live 1-line explanation
  let liveExplain;
  if (!circuitClosed) {
    liveExplain = isTe
      ? 'స్విచ్ OFFలో ఉంది — కాయిల్ తిరుగుతున్నా బల్బ్‌కు కరెంట్ వెళ్ళడం లేదు.'
      : 'Switch is OFF — coil spins, but no current reaches the bulb.';
  } else if (isZero) {
    liveExplain = isTe
      ? 'ఇప్పుడు 0 వద్ద ఉంది — కరెంట్ క్షణకాలం సున్నా అవుతుంది.'
      : 'At zero crossing — current is momentarily zero.';
  } else if (isPos) {
    liveExplain = isTe
      ? 'పై కొండ (+) — కరెంట్ ఒక వైపు వెళ్తోంది (0° → 180°).'
      : 'Top wave (+) — current flows forward (0° → 180°).';
  } else {
    liveExplain = isTe
      ? 'కింది లోయ (−) — కరెంట్ తిరగబడి వ్యతిరేక వైపు వెళ్తోంది (180° → 360°).'
      : 'Bottom wave (−) — current reverses direction (180° → 360°).';
  }

  return (
    <section className="graph-drawer" role="dialog" aria-label="AC Wave Graph">
      <div className="gd-head">
        <div className="gd-title">
          <Activity size={16} className="gd-icon" />
          <strong>
            {isTe ? 'AC వేవ్ గ్రాఫ్ (కరెంట్ దిశ)' : 'AC Wave Graph (Current Direction)'}
          </strong>
          <span className="gd-deg">{Math.round(deg)}°</span>
        </div>
        <button className="fpc-close" onClick={onClose} aria-label="Close graph">
          <X size={15} />
        </button>
      </div>

      <svg className="gd-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {/* Background half-cycle tints */}
        <rect x={padL} y={padT} width={plotW / 2} height={midY - padT} fill="rgba(34,197,94,0.08)" />
        <rect x={padL + plotW / 2} y={midY} width={plotW / 2} height={midY - padT} fill="rgba(56,189,248,0.08)" />

        {/* Center zero line */}
        <line x1={padL} y1={midY} x2={W - padR} y2={midY} stroke="#476591" strokeWidth="1.4" />
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#476591" strokeWidth="1.4" />

        {/* Zero dots */}
        {[0, 0.5, 1].map((f, i) => (
          <circle key={i} cx={padL + f * plotW} cy={midY} r="3" fill="#071022" stroke="#94a3b8" strokeWidth="1.3" />
        ))}

        {/* Full faint curve */}
        <path d={templatePts.join(' ')} fill="none" stroke="rgba(148,163,184,0.28)" strokeWidth="2" />

        {/* Traced live positive & negative curves */}
        {posPts.length > 1 && (
          <path d={posPts.join(' ')} fill="none" stroke="#22c55e" strokeWidth="3.2" strokeLinecap="round" />
        )}
        {negPts.length > 1 && (
          <path d={negPts.join(' ')} fill="none" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
        )}

        {/* Cursor vertical line + glowing live dot */}
        <line x1={curX} y1={padT} x2={curX} y2={H - padB} stroke="#facc15" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx={curX} cy={curY} r="7.5" fill={dotColor} opacity="0.28" />
        <circle cx={curX} cy={curY} r="4.3" fill="#facc15" stroke="#071022" strokeWidth="1.5" />

        {/* Axis labels */}
        <text x={padL - 8} y={midY - amp + 4} textAnchor="end" className="gd-axis pos">+</text>
        <text x={padL - 8} y={midY + 4} textAnchor="end" className="gd-axis">0</text>
        <text x={padL - 8} y={midY + amp + 4} textAnchor="end" className="gd-axis neg">−</text>

        <text x={padL} y={H - 8} textAnchor="middle" className="gd-axis">0°</text>
        <text x={padL + plotW * 0.25} y={H - 8} textAnchor="middle" className="gd-axis">90°</text>
        <text x={padL + plotW * 0.5} y={H - 8} textAnchor="middle" className="gd-axis">180°</text>
        <text x={padL + plotW * 0.75} y={H - 8} textAnchor="middle" className="gd-axis">270°</text>
        <text x={W - padR} y={H - 8} textAnchor="middle" className="gd-axis">360°</text>
      </svg>

      {/* Live 1-line dynamic explanation */}
      <div className={`gd-explain ${!circuitClosed ? 'off' : isPos ? 'pos' : isNeg ? 'neg' : 'zero'}`}>
        {liveExplain}
      </div>

      {/* Ultra-clear 3-chip legend */}
      <div className="gd-legend">
        <span className={`gd-chip pos ${isPos ? 'lit' : ''}`}>
          <b>+</b> {isTe ? 'ముందుకు' : 'Forward'}
        </span>
        <span className={`gd-chip zero ${isZero ? 'lit' : ''}`}>
          <b>0</b> {isTe ? 'సున్నా' : 'Zero'}
        </span>
        <span className={`gd-chip neg ${isNeg ? 'lit' : ''}`}>
          <b>−</b> {isTe ? 'వెనక్కి' : 'Reverse'}
        </span>
      </div>
    </section>
  );
}

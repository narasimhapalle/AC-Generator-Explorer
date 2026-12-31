import React from 'react';
import { Cpu, BookOpen, ShieldCheck, Layers } from 'lucide-react';

export default function AboutView() {
  return (
    <main className="page-container about-page">
      <div className="page-header">
        <div>
          <span className="panel-eyebrow">Project Overview</span>
          <h1>About AC Generator Explorer</h1>
          <p className="page-sub">
            An interactive 3D educational physics web application built for Class 10 AP State Board
            students and classroom teachers.
          </p>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <BookOpen size={22} className="f-icon cyan" />
          <h3>Curriculum Focus</h3>
          <p>
            Covers electromagnetic induction, Faraday’s Law, Fleming’s Right-Hand Rule, slip rings vs.
            split-ring commutators, stationary carbon brushes, open vs. closed circuits, AC sine
            waveforms, and energy conversion chains in simple Class 10 English.
          </p>
        </div>

        <div className="about-card">
          <Layers size={22} className="f-icon amber" />
          <h3>Authentic 3D Asset Pipeline</h3>
          <p>
            Modeled procedurally in <strong>Blender 5.3</strong> with 18 distinct clickable
            components, curved concave pole shoes, laminated soft-iron armature core, multi-turn
            copper coil, insulated Lead B passing through Slip Ring 1 to Slip Ring 2, spring-loaded
            graphite brushes, ball bearings, knife switch, center-zero galvanometer, and Edison bulb.
          </p>
        </div>

        <div className="about-card">
          <Cpu size={22} className="f-icon green" />
          <h3>Interactive Web Stack</h3>
          <p>
            Exported as optimized glTF Binary (<code>ac_generator.glb</code>) and rendered live in
            the browser with <strong>React 18</strong>, <strong>Three.js</strong>,{' '}
            <strong>OrbitControls</strong>, <strong>RoomEnvironment</strong> studio lighting, and
            synchronized SVG physics animations and waveform charts.
          </p>
        </div>

        <div className="about-card">
          <ShieldCheck size={22} className="f-icon yellow" />
          <h3>Scientific Honesty</h3>
          <p>
            The live waveform displays normalized <strong>induced EMF</strong>{' '}
            (<code>ε = εₘₐₓ · sin θ</code>) rather than invented voltage numbers. The galvanometer
            uses a pure center-zero scale (<code>− 0 +</code>). Energy conservation is emphasized
            throughout: mechanical energy is converted into electrical energy, which produces light
            and heat in the bulb.
          </p>
        </div>
      </div>
    </main>
  );
}

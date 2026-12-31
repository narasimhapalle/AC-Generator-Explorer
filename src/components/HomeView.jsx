import React from 'react';
import {
  Box,
  GraduationCap,
  PlayCircle,
  Zap,
  ArrowRight,
  Lightbulb,
  ListChecks,
} from 'lucide-react';
import { UI_TEXT } from '../data/translations.js';

export default function HomeView({ onNavigate, onStartLearning, lang = 'en' }) {
  const t = UI_TEXT[lang] || UI_TEXT.en;

  return (
    <main className="home-view">
      <section className="hero-card">
        <div className="hero-badge">
          <Zap size={14} /> {t.homeBadge}
        </div>
        <h1>
          {t.brandTitle}
        </h1>
        <p className="hero-desc">{t.homeDesc}</p>

        <div className="hero-actions">
          <button className="hero-btn primary" onClick={() => onNavigate('explore')}>
            <Box size={18} /> {t.homeBtnExplore} <ArrowRight size={16} />
          </button>
          <button className="hero-btn accent" onClick={onStartLearning}>
            <GraduationCap size={18} /> {t.homeBtnGuide}
          </button>
          <button className="hero-btn secondary" onClick={() => onNavigate('working')}>
            <PlayCircle size={18} /> {t.homeBtnWorking}
          </button>
        </div>

        <div className="energy-strip">
          <span className="energy-node elec">{t.energyChain}</span>
        </div>
      </section>

      {/* Simple 3-Question Summary Cards right on Home */}
      <section className="feature-grid">
        <div className="feature-card static-card">
          <Zap size={24} className="f-icon amber" />
          <h3>{t.qWhatDoesItDo}</h3>
          <p>{t.aWhatDoesItDo}</p>
        </div>

        <div className="feature-card static-card">
          <Lightbulb size={24} className="f-icon cyan" />
          <h3>{t.qConcept}</h3>
          <p>{t.aConcept}</p>
        </div>

        <button className="feature-card" onClick={() => onNavigate('components')}>
          <ListChecks size={24} className="f-icon green" />
          <h3>{t.qPartsList}</h3>
          <p>{t.explorerSub}</p>
        </button>
      </section>
    </main>
  );
}

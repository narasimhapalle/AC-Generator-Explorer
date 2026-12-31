import React from 'react';
import {
  Home,
  Box,
  Search,
  PlayCircle,
  Activity,
  HelpCircle,
  Info,
  GraduationCap,
  Zap,
  Languages,
} from 'lucide-react';
import { UI_TEXT } from '../data/translations.js';

export default function Navbar({
  activePage,
  onNavigate,
  onStartLearning,
  guidedActive,
  lang,
  onChangeLang,
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'explore', label: t.nav.explore, icon: Box },
    { id: 'components', label: t.nav.components, icon: Search },
    { id: 'working', label: t.nav.working, icon: PlayCircle },
    { id: 'waveform', label: t.nav.waveform, icon: Activity },
    { id: 'quiz', label: t.nav.quiz, icon: HelpCircle },
    { id: 'about', label: t.nav.about, icon: Info },
  ];

  return (
    <header className="navbar">
      <button className="brand" onClick={() => onNavigate('home')}>
        <span className="brand-icon">
          <Zap size={18} />
        </span>
        <span className="brand-text">
          <strong>{t.brandTitle}</strong>
          <small>{t.brandSub}</small>
        </span>
      </button>

      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-btn ${activePage === id ? 'active' : ''}`}
            onClick={() => onNavigate(id)}
          >
            <Icon size={15} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="nav-right-actions">
        {/* Prominent Switchable Language Toggle: English / తెలుగు */}
        <div className="lang-switch" role="group" aria-label="Language switcher">
          <Languages size={14} className="lang-icon" />
          <button
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            onClick={() => onChangeLang('en')}
          >
            EN
          </button>
          <button
            className={`lang-btn ${lang === 'te' ? 'active' : ''}`}
            onClick={() => onChangeLang('te')}
          >
            తెలుగు
          </button>
        </div>

        <button
          className={`start-learning-btn ${guidedActive ? 'active' : ''}`}
          onClick={onStartLearning}
        >
          <GraduationCap size={16} />
          <span>{guidedActive ? t.classroomActive : t.startLearning}</span>
        </button>
      </div>
    </header>
  );
}

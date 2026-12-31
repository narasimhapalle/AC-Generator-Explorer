import React from 'react';
import { ChevronLeft, ChevronRight, X, GraduationCap } from 'lucide-react';
import { GUIDED_LEARNING_STEPS } from '../data/stagesData.js';
import { UI_TEXT, getLocalizedPart } from '../data/translations.js';
import { getComponentById } from '../data/componentsData.js';

export default function GuidedLearningBar({
  stepIndex,
  onPrev,
  onNext,
  onExit,
  lang = 'en',
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;
  const total = GUIDED_LEARNING_STEPS.length;
  const current = GUIDED_LEARNING_STEPS[stepIndex] || GUIDED_LEARNING_STEPS[0];
  const progress = ((stepIndex + 1) / total) * 100;
  const loc = getLocalizedPart(getComponentById(current.componentId), lang);

  return (
    <div className="guided-bar" role="region" aria-label="Guided Classroom Mode">
      <div className="guided-progress-track">
        <div className="guided-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="guided-content">
        <div className="guided-left">
          <span className="guided-badge">
            <GraduationCap size={14} /> {t.stepLabel} {current.step} {t.ofLabel} {total}
          </span>
          <div>
            <strong className="guided-title">
              {lang === 'te' ? loc.name : current.title}
            </strong>
            <p className="guided-note">
              {lang === 'te' ? loc.explanation : current.note}
            </p>
          </div>
        </div>

        <div className="guided-actions">
          <button className="g-btn" onClick={onPrev} disabled={stepIndex === 0}>
            <ChevronLeft size={16} /> {t.prev}
          </button>
          <button className="g-btn primary" onClick={onNext} disabled={stepIndex >= total - 1}>
            {t.next} <ChevronRight size={16} />
          </button>
          <button className="g-btn icon" onClick={onExit} title="Exit">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Zap,
  Lightbulb,
  ListChecks,
  HelpCircle,
  MessageSquareText,
  Wrench,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Link2,
} from 'lucide-react';
import { getComponentById, COMPONENTS_DATA } from '../data/componentsData.js';
import { UI_TEXT, getLocalizedPart } from '../data/translations.js';

export default function RightInfoPanel({ selectedId, onSelectComponent, lang = 'en' }) {
  const [tab, setTab] = useState('part'); // 'part' | 'overview'
  const [showMore, setShowMore] = useState(false);

  const t = UI_TEXT[lang] || UI_TEXT.en;
  const comp = getComponentById(selectedId);
  const loc = getLocalizedPart(comp, lang);

  return (
    <aside className="panel right-panel">
      <div className="panel-header">
        <div>
          <div className="panel-eyebrow">{t.rightEyebrow}</div>
          <h2 className="panel-title">
            <span className="color-dot" style={{ background: comp.color }} />
            {tab === 'overview' ? t.qWhatDoesItDo : loc.name}
          </h2>
        </div>
        {tab === 'part' && <span className="cat-badge">{loc.category}</span>}
      </div>

      {/* Simple 2-Tab Switcher: This Part | Overview & Parts */}
      <div className="right-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={tab === 'part'}
          className={`rtab-btn ${tab === 'part' ? 'active' : ''}`}
          onClick={() => setTab('part')}
        >
          {t.partTab}
        </button>
        <button
          role="tab"
          aria-selected={tab === 'overview'}
          className={`rtab-btn ${tab === 'overview' ? 'active' : ''}`}
          onClick={() => setTab('overview')}
        >
          {t.overviewTab}
        </button>
      </div>

      <div className="info-scroll">
        {tab === 'overview' ? (
          <>
            {/* 1. What does an AC Generator do? */}
            <section className="info-card highlight-card">
              <div className="info-card-head">
                <Zap size={14} /> <span>{t.qWhatDoesItDo}</span>
              </div>
              <p className="lead-text">{t.aWhatDoesItDo}</p>
              <div className="energy-mini">{t.energyChain}</div>
            </section>

            {/* 2. What is the Concept? */}
            <section className="info-card classroom-card">
              <div className="info-card-head">
                <Lightbulb size={14} /> <span>{t.qConcept}</span>
              </div>
              <p className="lead-text">{t.aConcept}</p>
            </section>

            {/* 3. Which parts does it have? */}
            <section className="info-card">
              <div className="info-card-head">
                <ListChecks size={14} /> <span>{t.qPartsList}</span>
              </div>
              <div className="overview-parts-grid">
                {COMPONENTS_DATA.map((item, idx) => {
                  const itemLoc = getLocalizedPart(item, lang);
                  return (
                    <button
                      key={item.id}
                      className={`ov-part-chip ${item.id === selectedId ? 'active' : ''}`}
                      onClick={() => {
                        onSelectComponent(item.id);
                        setTab('part');
                      }}
                    >
                      <span className="ov-num">{idx + 1}</span>
                      <span className="ov-dot" style={{ background: item.color }} />
                      <span className="ov-name">{itemLoc.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* 1. What is this part? */}
            <section className="info-card highlight-card">
              <div className="info-card-head">
                <HelpCircle size={14} /> <span>{t.qWhatIsPart}</span>
              </div>
              <p className="lead-text">{loc.whatIsIt}</p>
            </section>

            {/* 2. Simple Explanation of this part */}
            <section className="info-card classroom-card">
              <div className="info-card-head">
                <MessageSquareText size={14} /> <span>{t.qPartExplanation}</span>
              </div>
              <p className="lead-text">{loc.explanation}</p>
            </section>

            {/* 3. What does it do? */}
            <section className="info-card">
              <div className="info-card-head">
                <Wrench size={14} /> <span>{t.qPartFunction}</span>
              </div>
              <p>{loc.functionText}</p>
            </section>

            {/* 4. Key Exam Point */}
            <section className="info-card exam-card">
              <div className="info-card-head">
                <CheckCircle2 size={14} /> <span>{t.qExamTip}</span>
              </div>
              <p>{loc.examTip}</p>
            </section>

            {/* Connected Parts */}
            <section className="info-card">
              <div className="info-card-head">
                <Link2 size={14} /> <span>{t.relatedParts}</span>
              </div>
              <div className="related-chips">
                {comp.relatedIds.map((rid) => {
                  const r = COMPONENTS_DATA.find((c) => c.id === rid);
                  if (!r) return null;
                  const rl = getLocalizedPart(r, lang);
                  return (
                    <button
                      key={rid}
                      className="related-chip"
                      onClick={() => onSelectComponent(rid)}
                    >
                      {rl.name}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Collapsible Full 10-Point Board Notes (kept neatly tucked away!) */}
            <button
              className="more-details-toggle"
              onClick={() => setShowMore((s) => !s)}
            >
              <span>{showMore ? t.lessDetailsBtn : t.moreDetailsBtn}</span>
              {showMore ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {showMore && (
              <div className="extra-notes">
                <section className="info-card">
                  <div className="info-card-head"><span>Why is it used?</span></div>
                  <p>{comp.whyUsed}</p>
                </section>
                <section className="info-card">
                  <div className="info-card-head"><span>How does it work?</span></div>
                  <p>{comp.howItWorks}</p>
                </section>
                <section className="info-card">
                  <div className="info-card-head"><span>During Generator Operation</span></div>
                  <p>{comp.duringOperation}</p>
                </section>
                <section className="info-card warn-card">
                  <div className="info-card-head"><span>If Removed or Fails</span></div>
                  <p>{comp.ifRemovedOrFails}</p>
                </section>
                <section className="info-card">
                  <div className="info-card-head"><span>Connection to Other Parts</span></div>
                  <p>{comp.connection}</p>
                </section>
                <section className="info-card exam-card">
                  <div className="info-card-head"><span>All Exam Points</span></div>
                  <ul className="exam-list">
                    {comp.examPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}

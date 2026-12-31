import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { COMPONENTS_DATA, COMPONENT_CATEGORIES } from '../data/componentsData.js';
import { UI_TEXT, getLocalizedPart } from '../data/translations.js';

export default function ComponentExplorer({ selectedId, onSelectAndExplore, lang = 'en' }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENTS_DATA.filter((c) => {
      const catOk = category === 'All' || c.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const loc = getLocalizedPart(c, lang);
      return (
        c.name.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.shortTag.toLowerCase().includes(q) ||
        loc.whatIsIt.toLowerCase().includes(q)
      );
    });
  }, [query, category, lang]);

  return (
    <main className="page-container">
      <div className="page-header">
        <div>
          <span className="panel-eyebrow">{t.explorerEyebrow}</span>
          <h1>{t.explorerTitle}</h1>
          <p className="page-sub">{t.explorerSub}</p>
        </div>

        <div className="search-wrap">
          <Search size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
          />
        </div>
      </div>

      <div className="cat-filter-row">
        {COMPONENT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'All' ? `${t.showAll} (${COMPONENTS_DATA.length})` : t.categories[cat] || cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No parts matched “{query}”.</div>
      ) : (
        <div className="explorer-grid">
          {filtered.map((comp) => {
            const loc = getLocalizedPart(comp, lang);
            return (
              <button
                key={comp.id}
                className={`explorer-card ${comp.id === selectedId ? 'active' : ''}`}
                onClick={() => onSelectAndExplore(comp.id)}
              >
                <div className="ec-top">
                  <span className="color-dot lg" style={{ background: comp.color }} />
                  <span className="ec-cat">{loc.category}</span>
                  <ArrowUpRight size={15} className="ec-arrow" />
                </div>
                <h3>{loc.name}</h3>
                <p className="ec-tag">{loc.shortTag}</p>
                <p className="ec-desc">{loc.functionText}</p>
                <div className="ec-foot">
                  <span>{t.inspect3d}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
}

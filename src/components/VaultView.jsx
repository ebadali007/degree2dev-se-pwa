import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  FileText,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { ALL_SEMESTER_COURSES } from '../data/coursesIndex.js';
import { ALL_ELECTIVES } from '../data/electivesData.js';
import { ALL_CV_SKILLS } from '../data/cvSkillsIndex.js';
import { CHEAT_SHEETS, INTERVIEW_FLASHCARDS } from '../data/arenaData.js';
import { useProgress } from '../context/ProgressContext.jsx';

export function VaultView({ onNavigate }) {
  const { bookmarks, toggleBookmark, resetProgress } = useProgress();
  const [query, setQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const courses = ALL_SEMESTER_COURSES.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.realityCheck.toLowerCase().includes(q)
    ).map((c) => ({
      type: 'course',
      id: c.code,
      label: `${c.code} (Sem ${c.semester}) — ${c.title}`,
      sub: c.tagline,
      tab: 'degree',
      params: { itemId: c.code },
    }));

    const electives = ALL_ELECTIVES.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.tagline.toLowerCase().includes(q) ||
        e.realityCheck.toLowerCase().includes(q)
    ).map((e) => ({
      type: 'elective',
      id: e.id,
      label: `Elective #${e.num} — ${e.title}`,
      sub: e.tagline,
      tab: 'degree',
      params: { itemId: e.id, subTab: 'electives' },
    }));

    const skills = ALL_CV_SKILLS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.aboutSkill.toLowerCase().includes(q)
    ).map((s) => ({
      type: 'skill',
      id: s.id,
      label: `CV Skill — ${s.name}`,
      sub: s.tagline,
      tab: 'skills',
      params: { itemId: s.id },
    }));

    const cards = INTERVIEW_FLASHCARDS.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q) || f.topic.toLowerCase().includes(q)
    ).map((f) => ({
      type: 'flashcard',
      id: f.id,
      label: `Interview Q (${f.topic}) — ${f.q}`,
      sub: f.a,
      tab: 'arena',
      params: { itemId: 'flashcards' },
    }));

    return [...courses, ...electives, ...skills, ...cards].slice(0, 25);
  }, [query]);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Global Search */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Revision Vault & Global Offline Search
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Search across all 42 SMIU courses, 16 electives, {ALL_CV_SKILLS.length} CV skills, flashcards & cheat sheets
          </p>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kuch bhi search karo: Python, Java, Node, Big-O, ACID, Hooks, CORS, PHP, Nonce, Solid..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm outline-none focus:border-teal-500"
          />
        </div>

        {searchResults && (
          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {searchResults.length} matches found
            </div>
            {searchResults.length === 0 ? (
              <div className="text-xs text-slate-500 py-2">Koi exact match nahi mila — alag keyword try karein.</div>
            ) : (
              <div className="space-y-2">
                {searchResults.map((r) => (
                  <button
                    key={`${r.type}-${r.id}`}
                    type="button"
                    onClick={() => onNavigate(r.tab, r.params)}
                    className="w-full text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:border-teal-500 border border-slate-200/80 dark:border-slate-700 p-3 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{r.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{r.sub}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-teal-600 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Bookmarks */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-amber-500" />
          Saved Bookmarks ({bookmarks.length})
        </h2>

        {bookmarks.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Abhi koi bookmark nahi hai. Kisi bhi course, elective ya CV skill par &quot;Save&quot; dabakar interview revision list banao!
          </p>
        ) : (
          <div className="space-y-2">
            {bookmarks.map((b) => (
              <div
                key={`${b.type}-${b.id}`}
                className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700 p-3 flex items-center justify-between gap-2"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (b.type === 'skill') onNavigate('skills', { itemId: b.id });
                    else if (b.type === 'elective') onNavigate('degree', { itemId: b.id, subTab: 'electives' });
                    else onNavigate('degree', { itemId: b.id });
                  }}
                  className="text-left min-w-0 flex-1 cursor-pointer"
                >
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{b.title}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{b.subtitle}</div>
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(b)}
                  aria-label="Remove bookmark"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cheat Sheets */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 px-1">
          <FileText className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          Interview Quick Cheat Sheets (8 Packs)
        </h2>

        <div className="grid md:grid-cols-2 gap-3">
          {CHEAT_SHEETS.map((cs) => (
            <article key={cs.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{cs.title}</h3>
                <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-bold shrink-0">
                  {cs.badge}
                </span>
              </div>
              <div className="space-y-1.5">
                {cs.rows.map((row, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5 text-xs">
                    <div className="font-extrabold font-mono text-indigo-700 dark:text-indigo-300">{row.label}</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">{row.detail}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reset Local Progress */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600 dark:text-slate-300">
          Progress locally saved in browser <code>localStorage</code>. Reset anytime if needed.
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

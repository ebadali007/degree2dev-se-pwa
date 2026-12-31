import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  FolderTree,
  HelpCircle,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_CV_SKILLS } from '../data/cvSkillsIndex.js';
import { getDeepResearch } from '../data/deepResearch/index.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { CodeBlock } from './layout/CodeBlock.jsx';
import { DeepResearchPanel } from './layout/DeepResearchPanel.jsx';

const SKILL_CATEGORIES = [
  'All',
  'Core Web Markup',
  'Programming Language',
  'Frontend Framework',
  'Full-Stack Framework',
  'Backend & CMS Language',
  'Backend Runtime',
  'Enterprise Language',
  'CMS & E-Commerce',
  'Integration & Backend',
  'Modern Engineering Workflow',
  'DevOps & Collaboration',
];

function SkillQuiz({ quiz, skillKey, onAllDone }) {
  const { recordQuizAttempt } = useProgress();
  const [answers, setAnswers] = useState({});

  const pick = (qi, oi, correct) => {
    if (answers[qi] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
    recordQuizAttempt(oi === correct);
    if (Object.keys(answers).length + 1 === quiz.length && onAllDone) {
      onAllDone();
    }
  };

  return (
    <div className="space-y-3">
      {quiz.map((q, qi) => {
        const chosen = answers[qi];
        const done = chosen !== undefined;
        return (
          <div key={`${skillKey}-q-${qi}`} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 bg-slate-50/70 dark:bg-slate-800/40">
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              Q{qi + 1}. {q.q}
            </div>
            <div className="grid gap-2">
              {q.options.map((opt, oi) => {
                const isSelected = chosen === oi;
                const isRight = oi === q.answerIndex;
                let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500';
                if (done) {
                  if (isRight) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                  else if (isSelected) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={done}
                    onClick={() => pick(qi, oi, q.answerIndex)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {done && (
              <div className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700">
                <strong className={chosen === q.answerIndex ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                  {chosen === q.answerIndex ? 'Sahi Jawab! ' : 'Concept Note: '}
                </strong>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function CvSkillsView({ initialParams }) {
  const { completedItems, markComplete, toggleComplete, toggleBookmark, isBookmarked, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(() => {
    if (initialParams?.itemId && ALL_CV_SKILLS.some((s) => s.id === initialParams.itemId)) {
      return initialParams.itemId;
    }
    return null;
  });
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [detailTab, setDetailTab] = useState('deep');

  useEffect(() => {
    if (initialParams?.itemId && ALL_CV_SKILLS.some((s) => s.id === initialParams.itemId)) {
      setSelectedId(initialParams.itemId);
      setDetailTab('deep');
    }
  }, [initialParams]);

  const activeSkill = useMemo(
    () => ALL_CV_SKILLS.find((s) => s.id === selectedId) || null,
    [selectedId]
  );

  useEffect(() => {
    if (activeSkill) {
      setLastVisited({
        module: 'skills',
        itemId: activeSkill.id,
        title: activeSkill.name,
        subtitle: activeSkill.tagline,
      });
    }
  }, [activeSkill, setLastVisited]);

  const filteredSkills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_CV_SKILLS.filter((s) => {
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.aboutSkill.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, search]);

  if (activeSkill) {
    const skillKey = `skill:${activeSkill.id}`;
    const isDone = completedItems.includes(skillKey);
    const saved = isBookmarked('skill', activeSkill.id);

    const deepResearch = getDeepResearch(activeSkill.id);

    const tabs = [
      { id: 'deep', label: 'Deep Internals', icon: Cpu },
      { id: 'when', label: 'Kab, Q & Projects', icon: Compass },
      { id: 'structure', label: 'Code Structure & Elements', icon: FolderTree },
      { id: 'story', label: 'Kahani & Situations', icon: Sparkles },
      { id: 'examples', label: 'Examples & Quiz', icon: HelpCircle },
    ];

    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            All CV Skills ({ALL_CV_SKILLS.length})
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  type: 'skill',
                  id: activeSkill.id,
                  title: activeSkill.name,
                  subtitle: activeSkill.tagline,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                saved
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {saved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() => toggleComplete(skillKey, 30)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                isDone ? 'bg-emerald-600 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isDone ? 'Mastered ✓' : 'Mark Mastered'}
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold">
              {activeSkill.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[11px] font-bold">
              {activeSkill.badge}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {activeSkill.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{activeSkill.tagline}</p>
          <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200/70 dark:border-teal-900/50 px-3.5 py-2 text-xs text-teal-900 dark:text-teal-200">
            <strong>SMIU Degree Bridge:</strong> {activeSkill.smiuBridge}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = detailTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setDetailTab(t.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {detailTab === 'deep' && (
          <DeepResearchPanel key={activeSkill.id} research={deepResearch} />
        )}

        {detailTab === 'when' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Yeh Skill / Language Asal Mein Kya Hai?
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeSkill.aboutSkill}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-teal-700 dark:text-teal-400 uppercase">Kab Use Hoti Hai?</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeSkill.whenWhyProjects.kabUseHotaHai}
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-400 uppercase">Kyun Use Hoti Hai?</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeSkill.whenWhyProjects.kyunUseHotaHai}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2">
              <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 uppercase">
                Kon Se Projects Mein Use Hoti Hai?
              </div>
              <ul className="space-y-1.5">
                {activeSkill.whenWhyProjects.konSeProjectsMe.map((p, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-900/50 p-4 space-y-1">
              <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300 uppercase">
                Kab Use NA Karein (Tradeoff!)
              </div>
              <p className="text-xs sm:text-sm text-rose-900 dark:text-rose-200 leading-relaxed">
                {activeSkill.whenWhyProjects.kabUseNaKarein}
              </p>
            </div>
          </div>
        )}

        {detailTab === 'structure' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FolderTree className="h-4 w-4 text-teal-600" />
                Production Folder & File Structure
              </h2>
              <CodeBlock code={activeSkill.codeStructure.folderTree} language="tree" title="Project Structure" />
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong>Execution Flow (Kaise Chalta Hai):</strong> {activeSkill.codeStructure.anatomyExplanation}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-600" />
                Key Coding Elements (Kya, Kab & Kaise Use Hote Hain)
              </h2>
              {activeSkill.codeStructure.codingElements.map((el, i) => (
                <div key={i} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300">{el.element}</div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong>Kya karta hai:</strong> {el.whatItDoes}
                  </p>
                  <p className="text-xs text-teal-700 dark:text-teal-300">
                    <strong>Kab use karein:</strong> {el.whenToUse}
                  </p>
                  <CodeBlock code={`${el.syntax}\n\n// Example:\n${el.example}`} language="code" title="Syntax & Usage" />
                </div>
              ))}
            </div>
          </div>
        )}

        {detailTab === 'story' && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-[11px] font-extrabold">
                <Sparkles className="h-3.5 w-3.5" />
                Developer Story
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{activeSkill.story.title}</h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {activeSkill.story.narrative}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                Real-Life Situations & Fixes
              </h2>
              {activeSkill.situations.map((s, idx) => (
                <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Situation {idx + 1}: {s.situation}
                  </div>
                  <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs text-rose-900 dark:text-rose-200">
                    <strong>Reason (Kyun Hua):</strong> {s.whyItHappens}
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                    <strong>Solution:</strong> {s.howToHandle}
                  </div>
                  {s.snippet && <CodeBlock code={s.snippet} language="code" title="Quick Fix Pattern" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {detailTab === 'examples' && (
          <div className="space-y-4">
            {activeSkill.examples.map((ex, idx) => (
              <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{ex.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{ex.explanation}</p>
                </div>
                <CodeBlock code={ex.code} language={ex.language || 'code'} title={ex.title} />
              </div>
            ))}

            <div className="space-y-2">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">Skill Mastery Check</h2>
              <SkillQuiz
                quiz={activeSkill.quiz}
                skillKey={skillKey}
                onAllDone={() => markComplete(skillKey, 30)}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Code2 className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Ebad Ali’s CV Skills & Languages Mastery
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Har skill ka code structure, coding elements, real-life situations, stories & examples
          </p>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skill/language (Python, Java, Node.js, React, Next.js, TypeScript, PHP, WordPress, AI Tools)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {filteredSkills.map((sk) => {
          const done = completedItems.includes(`skill:${sk.id}`);
          return (
            <button
              key={sk.id}
              type="button"
              onClick={() => {
                setSelectedId(sk.id);
                setDetailTab('deep');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 p-4 space-y-2 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold">
                  {sk.category}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mastered
                  </span>
                )}
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {sk.name}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                {sk.tagline}
              </p>
              <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 truncate">
                {sk.codeStructure.codingElements.length} coding elements • {sk.situations.length} situations • story
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

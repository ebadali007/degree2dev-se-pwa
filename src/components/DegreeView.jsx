import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquareQuote,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_SEMESTER_COURSES, SEMESTER_SUMMARIES } from '../data/coursesIndex.js';
import { ALL_ELECTIVES } from '../data/electivesData.js';
import { getDeepResearch } from '../data/deepResearch/index.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { CodeBlock } from './layout/CodeBlock.jsx';
import { DeepResearchPanel } from './layout/DeepResearchPanel.jsx';

const CATEGORY_OPTIONS = ['All', 'Core SE', 'CS & Systems', 'Math & Science', 'Humanities & Comms', 'Electives & FYP'];
const ELECTIVE_TRACKS = ['All', 'Architecture & Code', 'Quality & Security', 'Management & Strategy', 'Data & AI'];

function CourseQuiz({ quiz, itemKey, onAllCorrect }) {
  const { recordQuizAttempt } = useProgress();
  const [selected, setSelected] = useState({});

  const handleChoose = (qIdx, optIdx, correctIdx) => {
    if (selected[qIdx] !== undefined) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
    recordQuizAttempt(optIdx === correctIdx);
    const nextCount = Object.keys(selected).length + 1;
    if (nextCount === quiz.length && onAllCorrect) {
      onAllCorrect();
    }
  };

  return (
    <div className="space-y-3">
      {quiz.map((q, qi) => {
        const chosen = selected[qi];
        const answered = chosen !== undefined;
        return (
          <div key={`${itemKey}-q-${qi}`} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 bg-slate-50/70 dark:bg-slate-800/40">
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              Q{qi + 1}. {q.q}
            </div>
            <div className="grid gap-2">
              {q.options.map((opt, oi) => {
                const isSelected = chosen === oi;
                const isRight = oi === q.answerIndex;
                let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500';
                if (answered) {
                  if (isRight) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                  else if (isSelected) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={answered}
                    onClick={() => handleChoose(qi, oi, q.answerIndex)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700">
                <strong className={chosen === q.answerIndex ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                  {chosen === q.answerIndex ? 'Sahi Jawab! ' : 'Concept Check: '}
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

export function DegreeView({ initialParams }) {
  const { completedItems, markComplete, toggleComplete, toggleBookmark, isBookmarked, setLastVisited } = useProgress();
  const [subMode, setSubMode] = useState(initialParams?.subTab === 'electives' ? 'electives' : 'semesters');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTrack, setSelectedTrack] = useState('All');
  const [search, setSearch] = useState('');
  const [activeCourseCode, setActiveCourseCode] = useState(() => {
    if (initialParams?.itemId && ALL_SEMESTER_COURSES.some((c) => c.code === initialParams.itemId)) {
      return initialParams.itemId;
    }
    return null;
  });
  const [activeElectiveId, setActiveElectiveId] = useState(() => {
    if (initialParams?.itemId && ALL_ELECTIVES.some((e) => e.id === initialParams.itemId)) {
      return initialParams.itemId;
    }
    return null;
  });
  const [detailTab, setDetailTab] = useState('deep');

  useEffect(() => {
    if (initialParams?.subTab === 'electives') setSubMode('electives');
    if (initialParams?.itemId) {
      if (ALL_ELECTIVES.some((e) => e.id === initialParams.itemId)) {
        setSubMode('electives');
        setActiveElectiveId(initialParams.itemId);
        setActiveCourseCode(null);
      } else if (ALL_SEMESTER_COURSES.some((c) => c.code === initialParams.itemId)) {
        setSubMode('semesters');
        setActiveCourseCode(initialParams.itemId);
        setActiveElectiveId(null);
      }
      setDetailTab('deep');
    }
  }, [initialParams]);

  const activeItem = useMemo(() => {
    if (subMode === 'semesters' && activeCourseCode) {
      return ALL_SEMESTER_COURSES.find((c) => c.code === activeCourseCode) || null;
    }
    if (subMode === 'electives' && activeElectiveId) {
      return ALL_ELECTIVES.find((e) => e.id === activeElectiveId) || null;
    }
    return null;
  }, [subMode, activeCourseCode, activeElectiveId]);

  useEffect(() => {
    if (activeItem) {
      setLastVisited({
        module: 'degree',
        itemId: activeItem.code === 'SENxxx' ? activeItem.id : activeItem.code,
        title: `${activeItem.code === 'SENxxx' ? 'Elective' : activeItem.code}: ${activeItem.title}`,
        subtitle: activeItem.tagline,
      });
    }
  }, [activeItem, setLastVisited]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_SEMESTER_COURSES.filter((c) => {
      if (selectedSemester !== 'all' && c.semester !== Number(selectedSemester)) return false;
      if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.cvLink.toLowerCase().includes(q)
      );
    });
  }, [selectedSemester, selectedCategory, search]);

  const filteredElectives = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_ELECTIVES.filter((e) => {
      if (selectedTrack !== 'All' && e.track !== selectedTrack) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.tagline.toLowerCase().includes(q) ||
        e.cvLink.toLowerCase().includes(q)
      );
    });
  }, [selectedTrack, search]);

  if (activeItem) {
    const isElective = Boolean(activeItem.id && activeItem.code === 'SENxxx');
    const itemKey = isElective ? `elective:${activeItem.id}` : `course:${activeItem.code}`;
    const itemId = isElective ? activeItem.id : activeItem.code;
    const isDone = completedItems.includes(itemKey);
    const saved = isBookmarked(isElective ? 'elective' : 'course', itemId);

    const deepResearch = getDeepResearch(itemId);

    const tabs = [
      { id: 'deep', label: 'Deep Internals', icon: Cpu },
      { id: 'reality', label: 'Kya & Kyun', icon: Compass },
      { id: 'story', label: 'Kahani', icon: Sparkles },
      { id: 'situations', label: 'Situations', icon: AlertTriangle },
      { id: 'examples', label: 'Examples & Code', icon: Code2 },
      { id: 'interview', label: 'Interview + Quiz', icon: HelpCircle },
    ];

    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveCourseCode(null);
              setActiveElectiveId(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {isElective ? 'All 16 Electives' : 'All 8 Semesters'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  type: isElective ? 'elective' : 'course',
                  id: itemId,
                  title: `${isElective ? 'Elective' : activeItem.code}: ${activeItem.title}`,
                  subtitle: activeItem.tagline,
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
              onClick={() => toggleComplete(itemKey, 25)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                isDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isDone ? 'Mastered ✓' : 'Mark Mastered'}
            </button>
          </div>
        </div>

        {/* Header Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 font-mono text-xs font-extrabold">
              {isElective ? `Elective #${activeItem.num} (${activeItem.code})` : `${activeItem.code} • Sem ${activeItem.semester}`}
            </span>
            {!isElective && (
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">
                Credits: {activeItem.credits} • Pre-Req: {activeItem.preReq}
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold">
              {isElective ? activeItem.track : activeItem.category}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {activeItem.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{activeItem.tagline}</p>

          <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200/70 dark:border-teal-900/50 px-3.5 py-2 text-xs text-teal-900 dark:text-teal-200">
            <strong>CV Connection:</strong> {activeItem.cvLink}
          </div>
        </div>

        {/* Section Tabs */}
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
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        {detailTab === 'deep' && (
          <DeepResearchPanel key={itemId} research={deepResearch} />
        )}

        {detailTab === 'reality' && (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
                Asli Haqeeqat: Yeh Course Kyun Parhaya Gaya?
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed mt-2">
                {activeItem.realityCheck}
              </p>
            </div>

            {activeItem.whatYouActuallyLearned && (
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Is Course Ke Core Building Blocks
                </h3>
                <ul className="space-y-2">
                  {activeItem.whatYouActuallyLearned.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      <span className="h-5 w-5 rounded-full bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {detailTab === 'story' && (
          <div className="rounded-3xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-[11px] font-extrabold">
              <Sparkles className="h-3.5 w-3.5" />
              Kahani Se Samjho
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{activeItem.story.title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {activeItem.story.narrative}
            </p>
          </div>
        )}

        {detailTab === 'situations' && (
          <div className="space-y-3">
            {activeItem.situations.map((s, idx) => (
              <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Real Situation #{idx + 1}
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{s.situation}</div>
                <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/50 p-3 text-xs text-rose-900 dark:text-rose-200">
                  <strong>Agar Ignore Kiya Toh Kya Hoga:</strong> {s.whatHappens}
                </div>
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                  <strong>Engineering Solution:</strong> {s.solution}
                </div>
              </div>
            ))}
          </div>
        )}

        {detailTab === 'examples' && (
          <div className="space-y-4">
            {activeItem.examples.map((ex, idx) => (
              <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{ex.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{ex.explanation}</p>
                </div>
                <CodeBlock code={ex.code} language={ex.language || 'code'} title={ex.title} />
              </div>
            ))}
          </div>
        )}

        {detailTab === 'interview' && (
          <div className="space-y-4">
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquareQuote className="h-4 w-4 text-teal-600" />
                Interview & Viva Questions
              </h2>
              {activeItem.interviewPrep.map((qa, idx) => (
                <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">{qa.q}</div>
                  <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-200">
                    <strong>Weak / Ratta Answer:</strong> {qa.weakAnswer}
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    <strong>Strong Engineer Answer:</strong> {qa.strongAnswer}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">Self-Check Quiz</h2>
              <CourseQuiz
                quiz={activeItem.quiz}
                itemKey={itemKey}
                onAllCorrect={() => markComplete(itemKey, 25)}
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              SMIU BS Software Engineering Curriculum
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Official 8 Semesters (42 courses, 130 credits) + All 16 Listed SE Electives
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => setSubMode('semesters')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subMode === 'semesters'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              8 Semesters (42)
            </button>
            <button
              type="button"
              onClick={() => setSubMode('electives')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subMode === 'electives'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              16 Electives Lab
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              subMode === 'semesters'
                ? 'Search course code (CSC102, SEN304) ya topic (SQL, React, OOP)...'
                : 'Search 16 SMIU electives (Design Patterns, SOA, Data Mining)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm outline-none focus:border-teal-500"
          />
        </div>

        {subMode === 'semesters' ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedSemester('all')}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  selectedSemester === 'all'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                All Semesters
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSemester(String(s))}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    selectedSemester === String(s)
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Sem {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer border ${
                    selectedCategory === cat
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {ELECTIVE_TRACKS.map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setSelectedTrack(tr)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  selectedTrack === tr
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Semester Summary Note when filtered */}
      {subMode === 'semesters' && selectedSemester !== 'all' && (
        <div className="rounded-2xl bg-teal-50/80 dark:bg-teal-950/35 border border-teal-200/80 dark:border-teal-900/50 p-3.5 text-xs text-teal-900 dark:text-teal-200">
          {(() => {
            const meta = SEMESTER_SUMMARIES.find((s) => s.semester === Number(selectedSemester));
            return meta ? (
              <>
                <strong>Semester {meta.semester} — {meta.theme}:</strong> {meta.summary}
              </>
            ) : null;
          })()}
        </div>
      )}

      {/* List Grid */}
      {subMode === 'semesters' ? (
        <div className="grid sm:grid-cols-2 gap-3">
          {filteredCourses.map((c) => {
            const done = completedItems.includes(`course:${c.code}`);
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  setActiveCourseCode(c.code);
                  setDetailTab('deep');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-500 p-4 space-y-2 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-mono text-[11px] font-extrabold">
                      {c.code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Sem {c.semester} • {c.credits}
                    </span>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mastered
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {c.tagline}
                </p>
                <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold truncate">
                  CV Link: {c.cvLink}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {filteredElectives.map((el) => {
            const done = completedItems.includes(`elective:${el.id}`);
            return (
              <button
                key={el.id}
                type="button"
                onClick={() => {
                  setActiveElectiveId(el.id);
                  setDetailTab('deep');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-500 p-4 space-y-2 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono text-[11px] font-extrabold">
                      #{el.num} • {el.code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{el.track}</span>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mastered
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {el.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {el.tagline}
                </p>
                <div className="text-[11px] text-teal-700 dark:text-teal-400 font-semibold truncate">
                  CV Link: {el.cvLink}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

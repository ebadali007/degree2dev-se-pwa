import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FlipHorizontal,
  Layers,
  RotateCcw,
  Swords,
} from 'lucide-react';
import { INTERVIEW_FLASHCARDS, SIMULATION_SCENARIOS } from '../data/arenaData.js';
import { CV_PROJECTS_DEFENSE } from '../data/cvSkillsIndex.js';
import { useProgress } from '../context/ProgressContext.jsx';

export function ArenaView({ initialParams, onNavigate }) {
  const { completedItems, markComplete, recordQuizAttempt, reviewSrsCard, getDueCardIds } = useProgress();
  const [mode, setMode] = useState(() => {
    if (initialParams?.itemId === 'flashcards') return 'flashcards';
    if (initialParams?.itemId === 'projects') return 'projects';
    return 'situations';
  });

  // Simulation state
  const [simIndex, setSimIndex] = useState(0);
  const [simPicked, setSimPicked] = useState(null);

  // Flashcards SRS state
  const [onlyDue, setOnlyDue] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (initialParams?.itemId === 'flashcards') setMode('flashcards');
    else if (initialParams?.itemId === 'projects') setMode('projects');
    else if (initialParams?.itemId === 'situations') setMode('situations');
  }, [initialParams]);

  const activeSim = SIMULATION_SCENARIOS[simIndex] || SIMULATION_SCENARIOS[0];

  const allCardIds = useMemo(() => INTERVIEW_FLASHCARDS.map((c) => c.id), []);
  const dueIds = getDueCardIds(allCardIds);
  const cardDeck = useMemo(() => {
    if (!onlyDue) return INTERVIEW_FLASHCARDS;
    const set = new Set(dueIds);
    const filtered = INTERVIEW_FLASHCARDS.filter((c) => set.has(c.id));
    return filtered.length ? filtered : INTERVIEW_FLASHCARDS;
  }, [onlyDue, dueIds]);

  const safeCardIndex = Math.min(cardIndex, Math.max(0, cardDeck.length - 1));
  const activeCard = cardDeck[safeCardIndex];

  const handleSimOption = (idx) => {
    if (simPicked !== null) return;
    setSimPicked(idx);
    const isCorrect = idx === activeSim.correctIndex;
    recordQuizAttempt(isCorrect);
    if (isCorrect) {
      markComplete(`sim:${activeSim.id}`, 25);
    }
  };

  const handleNextSim = () => {
    setSimPicked(null);
    setSimIndex((prev) => (prev + 1) % SIMULATION_SCENARIOS.length);
  };

  const handleSrsRate = (quality) => {
    if (!activeCard) return;
    reviewSrsCard(activeCard.id, quality);
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % cardDeck.length);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Switcher */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Swords className="h-6 w-6 text-amber-500" />
            Situations Simulator & Interview Arena
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real production crisis handle karo, 3D SRS flashcards se interview answers pakke karo, aur CV projects defend karo
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setMode('situations')}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              mode === 'situations'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Crisis Simulator ({SIMULATION_SCENARIOS.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            SRS Flashcards ({dueIds.length} Due)
          </button>
          <button
            type="button"
            onClick={() => setMode('projects')}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              mode === 'projects'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            CV Projects Defense
          </button>
        </div>
      </div>

      {/* Mode 1: Production Situations Simulator */}
      {mode === 'situations' && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {SIMULATION_SCENARIOS.map((sc, i) => {
              const solved = completedItems.includes(`sim:${sc.id}`);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setSimIndex(i);
                    setSimPicked(null);
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                    i === simIndex
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : solved
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  #{i + 1} {solved ? '✓' : ''}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold">
                {activeSim.tag}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[11px] font-bold">
                {activeSim.difficulty}
              </span>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              {activeSim.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl">
              {activeSim.situation}
            </p>

            <div className="space-y-2">
              {activeSim.options.map((opt, idx) => {
                const answered = simPicked !== null;
                const isRight = idx === activeSim.correctIndex;
                const isSelected = simPicked === idx;
                let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-700 dark:text-slate-200';
                if (answered) {
                  if (isRight) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                  else if (isSelected) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSimOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {simPicked !== null && (
              <div className="rounded-2xl bg-teal-50/80 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-900/50 p-4 space-y-3 animate-fade-in">
                <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  <strong>Engineering Debrief:</strong> {activeSim.debrief}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {activeSim.relatedCourse && (
                    <button
                      type="button"
                      onClick={() => onNavigate('degree', { itemId: activeSim.relatedCourse })}
                      className="text-xs font-bold text-teal-700 dark:text-teal-300 underline cursor-pointer"
                    >
                      Open Course {activeSim.relatedCourse} →
                    </button>
                  )}
                  {activeSim.relatedSkill && (
                    <button
                      type="button"
                      onClick={() => onNavigate('skills', { itemId: activeSim.relatedSkill })}
                      className="text-xs font-bold text-indigo-700 dark:text-indigo-300 underline cursor-pointer"
                    >
                      Open Skill Guide →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextSim}
                    className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Next Situation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: SRS 3D Flashcards */}
      {mode === 'flashcards' && activeCard && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Card {safeCardIndex + 1} of {cardDeck.length} • {dueIds.length} due for review
            </div>
            <button
              type="button"
              onClick={() => {
                setOnlyDue((v) => !v);
                setCardIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                onlyDue
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {onlyDue ? 'Showing Due Cards' : 'Show Due Only'}
            </button>
          </div>

          <div
            className="perspective-1000 cursor-pointer"
            onClick={() => setFlipped((f) => !f)}
          >
            <div className={`relative min-h-[260px] preserve-3d ${flipped ? 'rotate-y-180' : ''}`}>
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-900/60 p-6 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
                    {activeCard.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
                    <FlipHorizontal className="h-3.5 w-3.5" />
                    Tap to Flip
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white text-center px-2">
                  {activeCard.q}
                </div>
                <div className="text-center text-xs text-slate-400 font-semibold">
                  Pehle khud jawab socho, phir tap karke verify karo!
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-indigo-700 p-6 flex flex-col justify-between shadow-md">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-teal-300">
                  Strong Interview Answer ({activeCard.topic})
                </div>
                <div className="space-y-3 overflow-y-auto my-2">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-100">{activeCard.a}</p>
                  <div className="rounded-xl bg-white/10 p-3 text-xs text-amber-200">
                    <strong>Desi Mental Model:</strong> {activeCard.urduTip}
                  </div>
                </div>
                <div className="text-[11px] text-slate-300 text-center">Neeche rating choose karo (SRS schedule save hoga)</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleSrsRate('again')}
              className="py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-extrabold cursor-pointer"
            >
              Again (Bhoola)
            </button>
            <button
              type="button"
              onClick={() => handleSrsRate('good')}
              className="py-3 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900 text-teal-700 dark:text-teal-300 text-xs font-extrabold cursor-pointer"
            >
              Good (+1–3d)
            </button>
            <button
              type="button"
              onClick={() => handleSrsRate('easy')}
              className="py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Easy (Locked!)
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: CV Projects Defense */}
      {mode === 'projects' && (
        <div className="space-y-3">
          {CV_PROJECTS_DEFENSE.map((proj) => (
            <article key={proj.id} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">{proj.title}</h2>
                <div className="flex flex-wrap gap-1">
                  {proj.stack.map((st) => (
                    <span key={st} className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-bold">
                      {st}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <strong>90-Second STAR Pitch:</strong> {proj.starSummary}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Likely Interview Follow-Up Questions
                </div>
                {proj.likelyQuestions.map((qa, qi) => (
                  <div key={qi} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1 text-xs">
                    <div className="font-extrabold text-slate-900 dark:text-white">{qa.q}</div>
                    <div className="text-slate-600 dark:text-slate-300 leading-relaxed">{qa.a}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

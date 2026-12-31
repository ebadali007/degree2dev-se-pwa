import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  BIG_PICTURE_STORY,
  CURRICULUM_META,
  DEGREE_TO_CV_BRIDGE,
  RESCUE_ROADMAP,
} from '../data/curriculumMeta.js';
import { ALL_SEMESTER_COURSES } from '../data/coursesIndex.js';
import { ALL_ELECTIVES } from '../data/electivesData.js';
import { ALL_CV_SKILLS } from '../data/cvSkillsIndex.js';
import { useProgress } from '../context/ProgressContext.jsx';

export function Dashboard({ onNavigate }) {
  const { completedItems, toggleComplete, displayStreak, xp, quizAccuracy, lastVisited } = useProgress();
  const [showFullStory, setShowFullStory] = useState(true);

  const coursesDone = completedItems.filter((k) => k.startsWith('course:')).length;
  const electivesDone = completedItems.filter((k) => k.startsWith('elective:')).length;
  const skillsDone = completedItems.filter((k) => k.startsWith('skill:')).length;
  const roadmapDone = completedItems.filter((k) => k.startsWith('roadmap:')).length;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-indigo-700 text-white p-5 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-bold">
              <GraduationCap className="h-3.5 w-3.5" />
              {CURRICULUM_META.university} • {CURRICULUM_META.studentBatch}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-bold">
              <Flame className="h-3.5 w-3.5" />
              {displayStreak}d Streak • {xp} XP
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              Assalam-o-Alaikum {CURRICULUM_META.studentName}! Ab Degree & CV Dono Crystal Clear Honge
            </h1>
            <p className="text-xs sm:text-sm text-teal-50/90 leading-relaxed max-w-3xl">
              Tumne 7 semesters waste nahi kiye — bas kisi ne poore <strong>{CURRICULUM_META.totalCourses} courses ({CURRICULUM_META.totalCreditHours} credits)</strong> aur tumhari <strong>CV skills</strong> ko ek saath jorr kar nahi dikhaya! Yahan har course aur har language/framework <strong>Kahani, Real-Life Situations, Code Structure</strong> aur <strong>Interview Answers</strong> ke saath mojood hai.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('degree')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-teal-800 font-extrabold text-xs shadow-sm hover:bg-teal-50 cursor-pointer transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Explore All 8 Semesters (42 Courses)
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/20 cursor-pointer transition-colors"
            >
              <Code2 className="h-4 w-4" />
              CV Skills & Code Structures ({ALL_CV_SKILLS.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('arena')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-100 font-bold text-xs border border-amber-300/30 cursor-pointer transition-colors"
            >
              <Swords className="h-4 w-4" />
              Interview & Crisis Simulator
            </button>
          </div>
        </div>
      </section>

      {/* Progress & Quick Resume */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">SMIU Courses</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {coursesDone} <span className="text-xs font-semibold text-slate-400">/ {ALL_SEMESTER_COURSES.length}</span>
          </div>
          <div className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold mt-1">8 Semesters covered</div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">SMIU Electives</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {electivesDone} <span className="text-xs font-semibold text-slate-400">/ {ALL_ELECTIVES.length}</span>
          </div>
          <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold mt-1">All 16 electives</div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">CV Skills</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {skillsDone} <span className="text-xs font-semibold text-slate-400">/ {ALL_CV_SKILLS.length}</span>
          </div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">Code anatomy + stories</div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Quiz Accuracy</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {quizAccuracy}%
          </div>
          <div className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-1">14-day plan: {roadmapDone}/14</div>
        </div>
      </section>

      {/* Continue Card */}
      {lastVisited && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/80 dark:border-teal-900/60 p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Last Visited • Resume Fast
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">{lastVisited.title}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{lastVisited.subtitle}</div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(lastVisited.module || 'degree', { itemId: lastVisited.itemId })}
            className="shrink-0 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            Open
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Big Picture Story */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              Big Picture Kahani
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1.5">
              {BIG_PICTURE_STORY.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{BIG_PICTURE_STORY.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowFullStory((s) => !s)}
            className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
            aria-label="Toggle story"
          >
            {showFullStory ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-3.5">
          {BIG_PICTURE_STORY.intro}
        </p>

        {showFullStory && (
          <div className="grid sm:grid-cols-2 gap-3">
            {BIG_PICTURE_STORY.stages.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5 bg-slate-50/50 dark:bg-slate-800/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-teal-700 dark:text-teal-400 font-mono">
                    STEP {st.step} • {st.courseCode}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{st.courseTitle}</h3>
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">{st.whatHappens}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{st.story}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Degree to CV Bridge */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Degree-to-CV Bridge: Tum Pehle Se SE Apply Kar Rahe Ho!
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dekho tumhari CV skills kaise exact SMIU courses ka practical roop hain
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DEGREE_TO_CV_BRIDGE.map((b, i) => (
            <div key={i} className="rounded-2xl border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2">
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{b.cvSkill}</div>
              <div className="flex flex-wrap gap-1">
                {b.smiuCourses.map((c) => (
                  <span
                    key={c}
                    className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-mono font-bold"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{b.truth}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SMIU Credit Hours Decoder */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              SMIU Official 130 Credit Hours Breakdown
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{CURRICULUM_META.creditNotationNote}</p>
          </div>
          <Award className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {CURRICULUM_META.creditBreakdown.map((item) => (
            <div key={item.format} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
              <div className="font-mono text-xs font-extrabold text-teal-700 dark:text-teal-300">
                {item.format} = {item.total} cr
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{item.meaning}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 14-Day Rescue Roadmap */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              14-Day "8th Semester Rescue Plan"
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Roz 1 mission complete karo — 2 hafton mein degree + CV + interview rock-solid!
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-extrabold">
            {roadmapDone}/14 Done
          </span>
        </div>

        <div className="space-y-2">
          {RESCUE_ROADMAP.map((r) => {
            const key = `roadmap:day-${r.day}`;
            const done = completedItems.includes(key);
            const targetTab =
              r.targetType === 'course'
                ? 'degree'
                : r.targetType === 'electives'
                  ? 'degree'
                  : r.targetType === 'skill'
                    ? 'skills'
                    : 'arena';

            return (
              <div
                key={r.day}
                className={`rounded-2xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                  done
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                    : 'bg-slate-50/60 dark:bg-slate-800/30 border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleComplete(key, 20)}
                    aria-label={`Mark day ${r.day} complete`}
                    className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 cursor-pointer border ${
                      done
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-600 text-transparent hover:border-teal-500'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300">
                        Day {r.day}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                        {r.title}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">{r.focus}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{r.mission}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate(targetTab, {
                      itemId: r.targetId,
                      subTab: r.targetType === 'electives' ? 'electives' : undefined,
                    })
                  }
                  className="self-start sm:self-center shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-500 cursor-pointer"
                >
                  Open Mission
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

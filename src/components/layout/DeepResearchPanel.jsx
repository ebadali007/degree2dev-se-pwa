import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  History,
  Layers,
  Terminal,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock.jsx';

export function DeepResearchPanel({ research }) {
  const [activeConcept, setActiveConcept] = useState(0);

  if (!research) {
    return null;
  }

  const concepts = research.concepts || [];
  const currentConcept = concepts[activeConcept] || concepts[0];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* 1. Why It Was Invented */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          <History className="h-4 w-4" />
          1. Pehle Kya Masla Tha? (Why This Was Invented)
        </div>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          {research.whyInvented}
        </p>
      </div>

      {/* 2. Under the Hood */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-indigo-800/70 p-5 space-y-3 shadow-sm">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-300">
          <Cpu className="h-4 w-4" />
          2. Under The Hood (RAM / CPU / Network / Engine Internals)
        </div>
        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre-line">
          {research.underTheHood}
        </p>
      </div>

      {/* 3. Visual Execution Trace */}
      {research.stepByStepTrace && (
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 px-1">
            <Terminal className="h-3.5 w-3.5 text-teal-600" />
            3. Step-by-Step Visual Execution Trace
          </div>
          <CodeBlock code={research.stepByStepTrace} language="trace" title="Execution & Memory Pipeline" />
        </div>
      )}

      {/* 4. Interactive Core Concept Breakdown */}
      {concepts.length > 0 && currentConcept && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              <Layers className="h-4 w-4" />
              4. Deep Concept Breakdown ({concepts.length} Core Pillars)
            </div>
            <span className="text-[11px] font-semibold text-slate-400">Ek-ek pillar tap karke samjho</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {concepts.map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveConcept(idx)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  idx === activeConcept
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {idx + 1}. {c.name.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              {currentConcept.name}
            </h3>

            <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 p-3 text-xs text-amber-900 dark:text-amber-200">
              <strong>Mental Model (Asan Tasveer):</strong> {currentConcept.mentalModel}
            </div>

            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="text-teal-700 dark:text-teal-400">Exact Technical Mechanism: </strong>
              {currentConcept.howItWorks}
            </div>

            {currentConcept.exampleTrace && (
              <div className="rounded-xl bg-slate-950 text-teal-200 font-mono text-[11px] sm:text-xs p-3 overflow-x-auto whitespace-pre-wrap">
                {currentConcept.exampleTrace}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Myths vs Technical Truth */}
      {research.misconceptions?.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4" />
            5. Common Misconceptions vs Technical Truth
          </div>
          <div className="space-y-2.5">
            {research.misconceptions.map((m, i) => (
              <div key={i} className="grid sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/40 p-3 text-xs text-rose-900 dark:text-rose-200">
                  <strong>Myth (Galatfahmi):</strong> {m.myth}
                </div>
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/40 p-3 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    <strong>Technical Truth:</strong> {m.truth}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

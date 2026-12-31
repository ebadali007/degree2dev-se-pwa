import React from 'react';
import {
  CheckCircle2,
  Download,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';

export function OfflineInstallModal({
  open,
  onClose,
  canInstall,
  onInstall,
  isIOS,
  offlineReady,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xl space-y-4 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-teal-50 dark:bg-teal-950/70 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                Mobile Offline Install
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bina internet ke university / safar me padhein
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-900/60 p-3.5 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
          {offlineReady ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          ) : (
            <WifiOff className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          )}
          <span>
            <strong>Ek baar internet par open kar lein:</strong> Is ke baad poore{' '}
            <strong>8 Semesters (42 courses)</strong>, <strong>16 SMIU Electives</strong>,{' '}
            <strong>14 Core Skills &amp; Languages + Code Structures</strong>,{' '}
            <strong>Situations Simulator</strong> aur <strong>Interview Flashcards</strong>{' '}
            <strong>100% offline</strong> chalte hain!
          </span>
        </div>

        {canInstall && (
          <button
            type="button"
            onClick={async () => {
              await onInstall();
              onClose();
            }}
            className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Install App Now (Add to Home Screen)
          </button>
        )}

        <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
          <div className="font-extrabold text-slate-900 dark:text-white">
            {isIOS ? 'iPhone / iPad (Safari) par tareeqa:' : 'Android Chrome par tareeqa:'}
          </div>
          {isIOS ? (
            <ol className="space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>
                Safari ke neeche <strong>Share</strong> icon (<Share className="inline h-3.5 w-3.5 mx-0.5" />) par tap karen.
              </li>
              <li>
                Neeche scroll karke <strong>“Add to Home Screen”</strong> chunein.
              </li>
              <li>
                Upar <strong>“Add”</strong> dabayen — Degree2Dev app icon screen par aa jayega!
              </li>
            </ol>
          ) : (
            <ol className="space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>
                Chrome ke upar right side <strong>3 dots (⋮)</strong> menu dabayen.
              </li>
              <li>
                <strong>“Install app”</strong> ya <strong>“Add to Home screen”</strong> par tap karen.
              </li>
              <li>
                Confirm karen — ab load-shedding ya bina Wi-Fi bhi interview prep chalti rahegi!
              </li>
            </ol>
          )}
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
          <strong>Privacy & Persistence:</strong> Tumhara sara progress, SRS flashcards aur bookmarks browser ke{' '}
          <code>localStorage</code> me locally save hota hai — zero login required.
        </p>
      </div>
    </div>
  );
}

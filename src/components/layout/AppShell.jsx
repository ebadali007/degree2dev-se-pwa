import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Compass,
  Download,
  Flame,
  GraduationCap,
  Library,
  Moon,
  Sparkles,
  Sun,
  Swords,
  WifiOff,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useOfflinePwa } from '../../hooks/useOfflinePwa.js';
import { OfflineInstallModal } from './OfflineInstallModal.jsx';

export const NAV_ITEMS = [
  { id: 'home', label: 'Roadmap', mobileLabel: 'Home', urdu: 'Big Picture & 14-Day Plan', icon: Compass },
  { id: 'degree', label: 'SMIU Degree', mobileLabel: 'Degree', urdu: '8 Semesters + 16 Electives', icon: GraduationCap },
  { id: 'skills', label: 'CV Skills', mobileLabel: 'Skills', urdu: 'Code Structure & Stories', icon: Code2 },
  { id: 'arena', label: 'Interview Arena', mobileLabel: 'Arena', urdu: 'Simulations & SRS Cards', icon: Swords },
  { id: 'vault', label: 'Vault & Search', mobileLabel: 'Vault', urdu: 'Cheat Sheets & Bookmarks', icon: Library },
];

export function AppShell({ activeTab, onNavigate, children }) {
  const { displayStreak, xp, theme, toggleTheme } = useProgress();
  const { isOnline, offlineReady, canInstall, promptInstall, isStandalone, isIOS } = useOfflinePwa();
  const [installModalOpen, setInstallModalOpen] = useState(false);

  const handleInstallClick = async () => {
    if (canInstall) {
      const accepted = await promptInstall();
      if (!accepted) setInstallModalOpen(true);
    } else {
      setInstallModalOpen(true);
    }
  };

  const activeMeta = NAV_ITEMS.find((i) => i.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/95 z-30">
        <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left cursor-pointer group w-full"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-700 via-teal-600 to-indigo-700 flex items-center justify-center text-white font-extrabold text-xs shadow-sm group-hover:scale-105 transition-transform shrink-0">
              &lt;/&gt;
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-tight truncate">
                Degree2Dev
              </div>
              <div className="text-[11px] font-medium text-teal-600 dark:text-teal-400 truncate">
                SMIU BS-SE • CV Mastery
              </div>
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-200/70 dark:border-teal-800/60'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">{item.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{item.urdu}</div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              <Flame className="h-4 w-4" />
              <span>{displayStreak}d streak</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{xp} XP</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Install PWA
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer shrink-0"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 px-1">
            <span className="inline-flex items-center gap-1">
              <span className={`h-1.5 w-1.5 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              {isOnline ? 'Online' : 'Offline Mode'}
            </span>
            <span>{offlineReady ? 'Offline Cached ✓' : 'SW Ready on Build'}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Mobile/Tablet Sticky Bar */}
        <header className="sticky top-0 z-20 lg:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5 pt-safe">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
            >
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-700 to-indigo-700 flex items-center justify-center text-white font-extrabold text-[11px] shrink-0">
                &lt;/&gt;
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight truncate">
                  {activeMeta.label}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {!isOnline ? 'Offline Mode Active' : activeMeta.urdu}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isOnline && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                  <WifiOff className="h-3 w-3" />
                  Offline
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold">
                <Sparkles className="h-3 w-3" />
                {xp}
              </span>
              {!isStandalone && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  aria-label="Install Offline App"
                  className="h-8 px-2.5 rounded-lg bg-teal-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden xs:inline">App</span>
                </button>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 px-1 pt-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl cursor-pointer transition-colors ${
                  active
                    ? 'text-teal-700 dark:text-teal-300'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div
                  className={`px-3 py-1 rounded-full transition-colors ${
                    active ? 'bg-teal-100/80 dark:bg-teal-950/70' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold leading-none">{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canInstall={canInstall}
        onInstall={promptInstall}
        isIOS={isIOS}
        offlineReady={offlineReady}
      />
    </div>
  );
}

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getTodayKey, getYesterdayKey, isSrsDue, scheduleNextSrs } from '../utils/srs.js';

const STORAGE_KEY = 'degree2dev_progress_v1';

const DEFAULT_STATE = {
  theme: 'light',
  xp: 0,
  streak: 1,
  lastActiveDate: null,
  completedItems: [], // e.g., 'course:CSC102', 'elective:design-patterns', 'skill:react-nextjs', 'situation:api-timeout', 'roadmap:day-1'
  bookmarks: [], // { type, id, title, subtitle }
  srsCards: {}, // cardId -> { box, dueAt, lastReviewedAt, reviews }
  quizStats: { correct: 0, total: 0 },
  lastVisited: { module: 'home', itemId: null, title: 'SMIU 8th-Sem Rescue Plan', subtitle: 'Start your mastery journey' },
};

function loadState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      quizStats: { ...DEFAULT_STATE.quizStats, ...(parsed.quizStats || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const recordActivity = useCallback((prev, xpGain = 0) => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    let nextStreak = prev.streak || 1;
    if (prev.lastActiveDate && prev.lastActiveDate !== today) {
      nextStreak = prev.lastActiveDate === yesterday ? nextStreak + 1 : 1;
    }
    return {
      ...prev,
      xp: (prev.xp || 0) + xpGain,
      streak: nextStreak,
      lastActiveDate: today,
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const markComplete = useCallback((key, xpGain = 25) => {
    setState((prev) => {
      const exists = prev.completedItems.includes(key);
      const nextItems = exists ? prev.completedItems : [...prev.completedItems, key];
      return recordActivity(
        { ...prev, completedItems: nextItems },
        exists ? 0 : xpGain
      );
    });
  }, [recordActivity]);

  const toggleComplete = useCallback((key, xpGain = 25) => {
    setState((prev) => {
      const exists = prev.completedItems.includes(key);
      const nextItems = exists
        ? prev.completedItems.filter((item) => item !== key)
        : [...prev.completedItems, key];
      return recordActivity(
        { ...prev, completedItems: nextItems },
        exists ? 0 : xpGain
      );
    });
  }, [recordActivity]);

  const toggleBookmark = useCallback((item) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id && b.type === item.type);
      const nextBookmarks = exists
        ? prev.bookmarks.filter((b) => !(b.id === item.id && b.type === item.type))
        : [{ ...item, savedAt: Date.now() }, ...prev.bookmarks];
      return { ...prev, bookmarks: nextBookmarks };
    });
  }, []);

  const isBookmarked = useCallback(
    (type, id) => state.bookmarks.some((b) => b.type === type && b.id === id),
    [state.bookmarks]
  );

  const reviewSrsCard = useCallback((cardId, quality) => {
    setState((prev) => {
      const current = prev.srsCards[cardId];
      const updated = scheduleNextSrs(current, quality);
      return recordActivity(
        {
          ...prev,
          srsCards: { ...prev.srsCards, [cardId]: updated },
        },
        quality === 'again' ? 5 : 15
      );
    });
  }, [recordActivity]);

  const recordQuizAttempt = useCallback((isCorrect) => {
    setState((prev) =>
      recordActivity(
        {
          ...prev,
          quizStats: {
            correct: (prev.quizStats?.correct || 0) + (isCorrect ? 1 : 0),
            total: (prev.quizStats?.total || 0) + 1,
          },
        },
        isCorrect ? 15 : 5
      )
    );
  }, [recordActivity]);

  const setLastVisited = useCallback((info) => {
    setState((prev) => ({
      ...prev,
      lastVisited: { ...info, updatedAt: Date.now() },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
  }, []);

  const displayStreak = useMemo(() => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    if (!state.lastActiveDate) return 1;
    if (state.lastActiveDate === today || state.lastActiveDate === yesterday) {
      return state.streak || 1;
    }
    return 1;
  }, [state.lastActiveDate, state.streak]);

  const quizAccuracy = useMemo(() => {
    const total = state.quizStats?.total || 0;
    if (!total) return 0;
    return Math.round(((state.quizStats?.correct || 0) / total) * 100);
  }, [state.quizStats]);

  const getDueCardIds = useCallback(
    (cardIds) => cardIds.filter((id) => isSrsDue(state.srsCards[id])),
    [state.srsCards]
  );

  const value = useMemo(
    () => ({
      ...state,
      displayStreak,
      quizAccuracy,
      toggleTheme,
      markComplete,
      toggleComplete,
      toggleBookmark,
      isBookmarked,
      reviewSrsCard,
      recordQuizAttempt,
      setLastVisited,
      getDueCardIds,
      resetProgress,
    }),
    [
      state,
      displayStreak,
      quizAccuracy,
      toggleTheme,
      markComplete,
      toggleComplete,
      toggleBookmark,
      isBookmarked,
      reviewSrsCard,
      recordQuizAttempt,
      setLastVisited,
      getDueCardIds,
      resetProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}

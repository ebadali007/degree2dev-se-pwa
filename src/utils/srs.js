export const SRS_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

export function scheduleNextSrs(currentRecord, quality) {
  const now = Date.now();
  const prevBox = currentRecord?.box ?? 0;

  let nextBox = prevBox;
  if (quality === 'again') {
    nextBox = 0;
  } else if (quality === 'good') {
    nextBox = Math.min(prevBox + 1, SRS_INTERVALS_DAYS.length - 1);
  } else if (quality === 'easy') {
    nextBox = Math.min(prevBox + 2, SRS_INTERVALS_DAYS.length - 1);
  }

  const days = SRS_INTERVALS_DAYS[nextBox] ?? 1;
  const dueAt =
    quality === 'again'
      ? now + 6 * 60 * 60 * 1000
      : now + days * 24 * 60 * 60 * 1000;

  return {
    box: nextBox,
    dueAt,
    lastReviewedAt: now,
    reviews: (currentRecord?.reviews ?? 0) + 1,
  };
}

export function isSrsDue(record, now = Date.now()) {
  if (!record) return true;
  return (record.dueAt ?? 0) <= now;
}

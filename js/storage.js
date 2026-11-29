const STORAGE_KEY = "jlpt_n3_state_v1";

export const DEFAULT_SETTINGS = {
  autoAudio: false,
  showHanViet: true,
  showFurigana: true,
  orderMode: "list", // "list" | "shuffle"
};

export function createInitialState() {
  return {
    version: 1,
    batchSize: 10,
    settings: { ...DEFAULT_SETTINGS },
    progress: {},
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      batchSize: [5, 10, 15, 20].includes(parsed.batchSize) ? parsed.batchSize : 10,
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function getWordProgress(state, wordId) {
  return (
    state.progress[String(wordId)] || {
      seen: false,
      correct: 0,
      wrong: 0,
      streak: 0,
      lastStudied: null,
    }
  );
}

/**
 * Status rules (Spec Section 9):
 * - new: not seen yet
 * - mastered: streak >= 2 (correct in 2 consecutive quizzes)
 * - hard: wrong >= 2 and not mastered
 * - learning: seen, not mastered, not hard
 */
export function getWordStatus(prog) {
  if (!prog || !prog.seen) return "new";
  if (prog.streak >= 2) return "mastered";
  if (prog.wrong >= 2) return "hard";
  return "learning";
}

export function getStatusLabel(status) {
  switch (status) {
    case "mastered":
      return "Đã thuộc";
    case "hard":
      return "Khó";
    case "learning":
      return "Đang học";
    default:
      return "Mới";
  }
}

export function markWordSeen(state, wordId) {
  const key = String(wordId);
  const prev = getWordProgress(state, wordId);
  state.progress[key] = {
    ...prev,
    seen: true,
    lastStudied: Date.now(),
  };
  saveState(state);
}

export function recordQuizResult(state, wordId, isCorrect) {
  const key = String(wordId);
  const prev = getWordProgress(state, wordId);
  state.progress[key] = {
    ...prev,
    seen: true,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    streak: isCorrect ? prev.streak + 1 : 0,
    lastStudied: Date.now(),
  };
  saveState(state);
}

export function getSummaryCounts(state, words) {
  let learned = 0;
  let mastered = 0;
  let hard = 0;
  for (const w of words) {
    const p = getWordProgress(state, w.id);
    const st = getWordStatus(p);
    if (p.seen) learned++;
    if (st === "mastered") mastered++;
    if (st === "hard") hard++;
  }
  return { learned, mastered, hard, total: words.length };
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Select batch words per Spec Section 7:
 * 1. Unlearned words first (by ID or shuffled).
 * 2. If fewer than batchSize, top up with Hard words, then oldest lastStudied.
 * 3. If all learned, Hard words first, then lowest correct count.
 */
export function selectBatchWords(state, words, count) {
  const byOrder = (list) =>
    state.settings.orderMode === "shuffle"
      ? shuffleArray(list)
      : [...list].sort((a, b) => a.id - b.id);

  const enriched = words.map((w) => {
    const p = getWordProgress(state, w.id);
    return { word: w, prog: p, status: getWordStatus(p) };
  });

  const unlearned = byOrder(enriched.filter((x) => !x.prog.seen).map((x) => x.word));
  if (unlearned.length >= count) {
    return unlearned.slice(0, count);
  }

  const pickedIds = new Set(unlearned.map((w) => w.id));
  const result = [...unlearned];

  const hardWords = byOrder(
    enriched
      .filter((x) => !pickedIds.has(x.word.id) && x.status === "hard")
      .map((x) => x.word)
  );
  for (const w of hardWords) {
    if (result.length >= count) break;
    pickedIds.add(w.id);
    result.push(w);
  }

  if (result.length < count) {
    const remaining = enriched
      .filter((x) => !pickedIds.has(x.word.id))
      .sort((a, b) => {
        if (unlearned.length === 0) {
          if (a.prog.correct !== b.prog.correct) return a.prog.correct - b.prog.correct;
        }
        return (a.prog.lastStudied || 0) - (b.prog.lastStudied || 0);
      })
      .map((x) => x.word);
    for (const w of remaining) {
      if (result.length >= count) break;
      result.push(w);
    }
  }

  return result;
}

export function selectHardWords(state, words, maxCount = 20) {
  const hard = words.filter((w) => getWordStatus(getWordProgress(state, w.id)) === "hard");
  return hard.slice(0, maxCount);
}

export function exportStateJson(state) {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== "object" || typeof parsed.progress !== "object") {
    throw new Error("Tệp tiến độ không hợp lệ.");
  }
  const next = {
    version: 1,
    batchSize: [5, 10, 15, 20].includes(parsed.batchSize) ? parsed.batchSize : 10,
    settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
    progress: parsed.progress,
  };
  saveState(next);
  return next;
}

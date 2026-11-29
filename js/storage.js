const STORAGE_KEY = "jlpt_n3_state_v1";

export const DEFAULT_SETTINGS = {
  autoAudio: false,
  showHanViet: true,
  showFurigana: true,
  orderMode: "list", // "list" | "shuffle"
};

export function createInitialState() {
  return {
    version: 2,
    mode: "vocab", // "vocab" | "grammar"
    batchSize: 10,
    grammarBatchSize: 5,
    grammarGroup: "all", // "all" | "A" | "B" | "C" | "D" | "E"
    settings: { ...DEFAULT_SETTINGS },
    progress: {},
    grammarProgress: {},
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      version: 2,
      mode: parsed.mode === "grammar" ? "grammar" : "vocab",
      batchSize: [5, 10, 15, 20].includes(parsed.batchSize) ? parsed.batchSize : 10,
      grammarBatchSize: [3, 5, 8, 10].includes(parsed.grammarBatchSize)
        ? parsed.grammarBatchSize
        : 5,
      grammarGroup: ["all", "A", "B", "C", "D", "E"].includes(parsed.grammarGroup)
        ? parsed.grammarGroup
        : "all",
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
      grammarProgress:
        parsed.grammarProgress && typeof parsed.grammarProgress === "object"
          ? parsed.grammarProgress
          : {},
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

export function getWordProgress(state, wordId, mapKey = "progress") {
  const map = state[mapKey] || {};
  return (
    map[String(wordId)] || {
      seen: false,
      familiarity: null, // "unknown" | "vague" | "known"
      correct: 0,
      wrong: 0,
      streak: 0,
      lastStudied: null,
      lastQuestionKey: null,
    }
  );
}

export function getFamiliarityLabel(level) {
  switch (level) {
    case "unknown":
      return "Chưa nhớ";
    case "vague":
      return "Hơi nhớ";
    case "known":
      return "Đã nhớ";
    default:
      return "";
  }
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

export function markWordSeen(state, wordId, mapKey = "progress") {
  const key = String(wordId);
  const prev = getWordProgress(state, wordId, mapKey);
  state[mapKey][key] = {
    ...prev,
    seen: true,
    lastStudied: Date.now(),
  };
  saveState(state);
}

export function recordFamiliarity(state, wordId, level, mapKey = "progress") {
  const key = String(wordId);
  const prev = getWordProgress(state, wordId, mapKey);
  state[mapKey][key] = {
    ...prev,
    seen: true,
    familiarity: level,
    lastStudied: Date.now(),
  };
  saveState(state);
}

export function recordQuizResult(state, wordId, isCorrect, mapKey = "progress", questionKey = null) {
  const key = String(wordId);
  const prev = getWordProgress(state, wordId, mapKey);
  state[mapKey][key] = {
    ...prev,
    seen: true,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    streak: isCorrect ? prev.streak + 1 : 0,
    lastStudied: Date.now(),
    lastQuestionKey: questionKey ?? prev.lastQuestionKey,
  };
  saveState(state);
}

export function getSummaryCounts(state, items, mapKey = "progress") {
  let learned = 0;
  let mastered = 0;
  let hard = 0;
  let unknown = 0;
  let vague = 0;
  let known = 0;
  let reviewCount = 0;
  for (const w of items) {
    const p = getWordProgress(state, w.id, mapKey);
    const st = getWordStatus(p);
    if (p.seen) learned++;
    if (st === "mastered") mastered++;
    if (st === "hard") hard++;
    if (p.familiarity === "unknown") unknown++;
    if (p.familiarity === "vague") vague++;
    if (p.familiarity === "known") known++;
    if (p.familiarity === "unknown" || p.familiarity === "vague" || st === "hard") {
      reviewCount++;
    }
  }
  return { learned, mastered, hard, unknown, vague, known, reviewCount, total: items.length };
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPriorityRank(prog, status) {
  if (prog.familiarity === "unknown") return 0; // Ưu tiên cao nhất: chưa hiểu gì
  if (status === "hard") return 1;
  if (prog.familiarity === "vague") return 2; // Hiểu sơ sơ
  if (status === "learning") return 3;
  return 4;
}

/**
 * Select batch words:
 * 1. Unlearned words first (by ID or shuffled).
 * 2. Top up prioritizing: Chưa hiểu gì -> Khó -> Hiểu sơ sơ -> oldest lastStudied.
 */
export function selectBatchWords(state, items, count, mapKey = "progress") {
  const byOrder = (list) =>
    state.settings.orderMode === "shuffle"
      ? shuffleArray(list)
      : [...list].sort((a, b) => (a.num ?? a.id) - (b.num ?? b.id));

  const enriched = items.map((w) => {
    const p = getWordProgress(state, w.id, mapKey);
    return { word: w, prog: p, status: getWordStatus(p) };
  });

  const unlearned = byOrder(enriched.filter((x) => !x.prog.seen).map((x) => x.word));
  if (unlearned.length >= count) {
    return unlearned.slice(0, count);
  }

  const pickedIds = new Set(unlearned.map((w) => w.id));
  const result = [...unlearned];

  const remaining = enriched
    .filter((x) => !pickedIds.has(x.word.id))
    .sort((a, b) => {
      const ra = getPriorityRank(a.prog, a.status);
      const rb = getPriorityRank(b.prog, b.status);
      if (ra !== rb) return ra - rb;
      if (a.prog.correct !== b.prog.correct) return a.prog.correct - b.prog.correct;
      return (a.prog.lastStudied || 0) - (b.prog.lastStudied || 0);
    })
    .map((x) => x.word);

  for (const w of remaining) {
    if (result.length >= count) break;
    result.push(w);
  }

  return result;
}

export function selectHardWords(state, items, maxCount = 20, mapKey = "progress") {
  const candidates = items
    .map((w) => {
      const p = getWordProgress(state, w.id, mapKey);
      const st = getWordStatus(p);
      return { word: w, prog: p, status: st };
    })
    .filter((x) => x.prog.familiarity === "unknown" || x.prog.familiarity === "vague" || x.status === "hard")
    .sort((a, b) => {
      const ra = getPriorityRank(a.prog, a.status);
      const rb = getPriorityRank(b.prog, b.status);
      if (ra !== rb) return ra - rb;
      return (a.prog.lastStudied || 0) - (b.prog.lastStudied || 0);
    })
    .map((x) => x.word);

  return candidates.slice(0, maxCount);
}

export function selectWordsByFamiliarity(state, items, level, maxCount = 20, mapKey = "progress") {
  return items
    .filter((w) => getWordProgress(state, w.id, mapKey).familiarity === level)
    .sort((a, b) => {
      const pa = getWordProgress(state, a.id, mapKey);
      const pb = getWordProgress(state, b.id, mapKey);
      return (pa.lastStudied || 0) - (pb.lastStudied || 0);
    })
    .slice(0, maxCount);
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
    version: 2,
    mode: parsed.mode === "grammar" ? "grammar" : "vocab",
    batchSize: [5, 10, 15, 20].includes(parsed.batchSize) ? parsed.batchSize : 10,
    grammarBatchSize: [3, 5, 8, 10].includes(parsed.grammarBatchSize)
      ? parsed.grammarBatchSize
      : 5,
    grammarGroup: ["all", "A", "B", "C", "D", "E"].includes(parsed.grammarGroup)
      ? parsed.grammarGroup
      : "all",
    settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
    progress: parsed.progress,
    grammarProgress:
      parsed.grammarProgress && typeof parsed.grammarProgress === "object"
        ? parsed.grammarProgress
        : {},
  };
  saveState(next);
  return next;
}

export function resetProgress(state, target = "both") {
  if (target === "vocab" || target === "both") {
    state.progress = {};
  }
  if (target === "grammar" || target === "both") {
    state.grammarProgress = {};
  }
  saveState(state);
  return state;
}

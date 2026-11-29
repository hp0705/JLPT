import { getWordProgress, shuffleArray } from "./storage.js";

export const GRAMMAR_QUIZ_MODES = {
  mixed: "Hỗn hợp",
  g1: "Chỉ điền mẫu (G1)",
  g2: "Chỉ chia động từ (G2)",
};

function buildG1Question(pattern) {
  return {
    id: `${pattern.id}-g1`,
    questionKey: `${pattern.id}-g1`,
    item: pattern,
    type: "g1",
    typeLabel: "Điền mẫu vào câu (G1)",
    promptText: pattern.cloze.sentence,
    correctAnswer: pattern.cloze.answer,
    options: shuffleArray([pattern.cloze.answer, ...pattern.cloze.distractors]),
    isRetry: false,
  };
}

function buildG2Question(pattern, qIndex = 0) {
  const cq = pattern.conjugationQuestions[qIndex] || pattern.conjugationQuestions[0];
  return {
    id: `${pattern.id}-g2-${qIndex}`,
    questionKey: `${pattern.id}-g2-${qIndex}`,
    item: pattern,
    type: "g2",
    typeLabel: "Chia động từ (G2)",
    promptText: cq.prompt,
    correctAnswer: cq.answer,
    options: shuffleArray([cq.answer, ...cq.distractors]),
    isRetry: false,
  };
}

/**
 * Build grammar quiz questions:
 * - 1 question per pattern in batch
 * - G1 applies to all 25 patterns; G2 applies only to Group A (G01-G05)
 * - In mixed mode, Group A avoids repeating lastQuestionKey when alternatives exist
 */
export function buildGrammarQuizQuestions(state, batchPatterns, mode = "mixed") {
  const shuffled = shuffleArray(batchPatterns);
  return shuffled.map((pattern) => {
    const canG2 = pattern.group === "A" && pattern.conjugationQuestions.length > 0;
    if (mode === "g1" || !canG2) {
      return buildG1Question(pattern);
    }

    const lastKey = getWordProgress(state, pattern.id, "grammarProgress").lastQuestionKey;

    if (mode === "g2") {
      const candidates = pattern.conjugationQuestions.map((_, idx) =>
        buildG2Question(pattern, idx)
      );
      const fresh = candidates.filter((c) => c.questionKey !== lastKey);
      const pickPool = fresh.length > 0 ? fresh : candidates;
      return pickPool[Math.floor(Math.random() * pickPool.length)];
    }

    // Mixed mode for Group A: G1 + all G2 variants, avoiding lastKey
    const allCandidates = [
      buildG1Question(pattern),
      ...pattern.conjugationQuestions.map((_, idx) => buildG2Question(pattern, idx)),
    ];
    const fresh = allCandidates.filter((c) => c.questionKey !== lastKey);
    const pickPool = fresh.length > 0 ? fresh : allCandidates;
    return pickPool[Math.floor(Math.random() * pickPool.length)];
  });
}

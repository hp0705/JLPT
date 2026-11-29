import { shuffleArray } from "./storage.js";

export const QUIZ_MODES = {
  mixed: "Hỗn hợp 3 dạng",
  reading: "Từ → Cách đọc",
  meaning: "Từ → Nghĩa",
  cloze: "Điền từ vào câu",
};

function pickMeaningDistractors(targetWord, allWords) {
  const pool = shuffleArray(
    allWords.filter((w) => w.id !== targetWord.id && w.meaning !== targetWord.meaning)
  );
  const picked = [];
  const seenMeanings = new Set([targetWord.meaning]);
  for (const w of pool) {
    if (!seenMeanings.has(w.meaning)) {
      seenMeanings.add(w.meaning);
      picked.push(w.meaning);
      if (picked.length === 3) break;
    }
  }
  return picked;
}

export function buildQuestionForWord(word, type, allWords) {
  if (type === "reading" && word.hasKanji && word.readingDistractors.length === 3) {
    return {
      id: `${word.id}-reading`,
      word,
      type: "reading",
      typeLabel: "Chọn cách đọc (読み)",
      correctAnswer: word.reading,
      options: shuffleArray([word.reading, ...word.readingDistractors]),
      isRetry: false,
    };
  }

  if (type === "meaning") {
    const distractors = pickMeaningDistractors(word, allWords);
    return {
      id: `${word.id}-meaning`,
      word,
      type: "meaning",
      typeLabel: "Chọn nghĩa tiếng Việt",
      correctAnswer: word.meaning,
      options: shuffleArray([word.meaning, ...distractors]),
      isRetry: false,
    };
  }

  // Default: cloze (Điền từ vào câu)
  return {
    id: `${word.id}-cloze`,
    word,
    type: "cloze",
    typeLabel: "Điền từ vào câu ví dụ",
    correctAnswer: word.cloze.answer,
    options: shuffleArray([word.cloze.answer, ...word.cloze.distractors]),
    isRetry: false,
  };
}

/**
 * Generate quiz questions for a batch of words.
 * Each word appears exactly once in the initial pass.
 */
export function buildQuizQuestions(batchWords, allWords, mode = "mixed", preferCloze = false) {
  const shuffled = shuffleArray(batchWords);
  const questions = shuffled.map((word, idx) => {
    let type = mode;
    if (mode === "mixed") {
      if (preferCloze) {
        // Hard-word review: prioritize cloze & meaning
        type = idx % 3 === 0 ? "meaning" : "cloze";
      } else if (!word.hasKanji) {
        type = idx % 2 === 0 ? "cloze" : "meaning";
      } else {
        const mod = idx % 3;
        type = mod === 0 ? "reading" : mod === 1 ? "meaning" : "cloze";
      }
    } else if (mode === "reading" && !word.hasKanji) {
      type = "meaning";
    }
    return buildQuestionForWord(word, type, allWords);
  });

  return questions;
}

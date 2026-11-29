import { WORDS } from "./data/words.js";
import {
  createInitialState,
  exportStateJson,
  getFamiliarityLabel,
  getStatusLabel,
  getSummaryCounts,
  getWordProgress,
  getWordStatus,
  importStateJson,
  loadState,
  markWordSeen,
  recordFamiliarity,
  recordQuizResult,
  saveState,
  selectBatchWords,
  selectHardWords,
  selectWordsByFamiliarity,
  shuffleArray,
} from "./js/storage.js";
import { buildQuestionForWord, buildQuizQuestions, QUIZ_MODES } from "./js/quiz.js";
import { initTTS, isTTSAvailable, onTTSChange, speakJapanese } from "./js/tts.js";

const container = document.getElementById("screen-container");
const sheetBackdrop = document.getElementById("sheet-backdrop");
const sheetPanel = document.getElementById("sheet-panel");
const dialogBackdrop = document.getElementById("dialog-backdrop");
const dialogPanel = document.getElementById("dialog-panel");
const importFileInput = document.getElementById("import-file-input");

let state = loadState();
let screen = "home"; // home | study | summary | quiz | results | list | settings

// Active session state
let session = {
  isHardReview: false,
  batchWords: [],
  cardQueue: [],
  cardIndex: 0,
  cardFlipped: false,
  historyStack: [],
  quizMode: "mixed",
  quizQueue: [],
  quizIndex: 0,
  quizAnswered: false,
  selectedOption: null,
  firstPassTotal: 0,
  firstPassCorrect: 0,
  wrongWordsMap: new Map(),
};

let listQuery = "";
let listFilter = "all";

initTTS();
onTTSChange(() => render());

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function highlightTargetInExample(sentence, word) {
  const escapedSentence = escapeHtml(sentence);
  const escapedWord = escapeHtml(word);
  if (escapedWord && escapedSentence.includes(escapedWord)) {
    return escapedSentence.replace(
      escapedWord,
      `<span class="quiz-underline">${escapedWord}</span>`
    );
  }
  return escapedSentence;
}

function formatClozeSentence(sentence, filledWord = null) {
  const escaped = escapeHtml(sentence);
  const replacement = filledWord
    ? `<span class="quiz-underline">${escapeHtml(filledWord)}</span>`
    : `<span class="quiz-blank">（　）</span>`;
  return escaped.replace("（　）", replacement);
}

function buildCardBackHtml(w) {
  const ttsOk = isTTSAvailable();
  const kanjiHtml =
    w.hasKanji && w.kanjiParts.length > 0 && state.settings.showHanViet
      ? `<div>
          <div class="section-label">Tách kanji</div>
          <div class="kanji-parts">
            ${w.kanjiParts
              .map(
                (p) =>
                  `<span class="kanji-chip"><strong>${escapeHtml(p.kanji)}</strong> ${escapeHtml(p.hanViet)}</span>`
              )
              .join("")}
          </div>
        </div>`
      : "";

  const collocsHtml =
    w.collocations.length > 0
      ? `<div>
          <div class="section-label">Cụm hay đi kèm</div>
          <div class="chip-list">
            ${w.collocations.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join("")}
          </div>
        </div>`
      : "";

  const noteHtml = w.note
    ? `<div class="note-box"><strong>Lưu ý:</strong> ${escapeHtml(w.note)}</div>`
    : "";

  const similarHtml = w.similar
    ? `<div>
        <div class="section-label">Gần nghĩa / dễ nhầm</div>
        <button type="button" class="similar-btn" data-similar="${escapeHtml(w.similar)}">
          ${escapeHtml(w.similar)}
        </button>
      </div>`
    : "";

  return `
    <div class="flashcard-back">
      <div class="back-header">
        <div>
          <div class="back-word">${escapeHtml(w.word)}</div>
          ${w.hasKanji ? `<div class="back-reading">${escapeHtml(w.reading)}</div>` : ""}
          ${
            !w.hasKanji
              ? `<div class="back-reading">Thường viết bằng kana</div>`
              : state.settings.showHanViet
              ? `<div class="word-hanviet" style="margin:2px 0 4px;">${escapeHtml(w.hanViet)}</div>`
              : ""
          }
          <span class="pos-tag">${escapeHtml(w.pos)}</span>
        </div>
        ${
          ttsOk
            ? `<button type="button" class="audio-btn" data-speak="${escapeHtml(w.word)}" aria-label="Phát âm từ">🔊 Nghe</button>`
            : ""
        }
      </div>

      <div class="meaning-box">${escapeHtml(w.meaning)}</div>

      ${kanjiHtml}
      ${collocsHtml}

      <div>
        <div class="section-label">Câu ví dụ</div>
        <div class="example-box">
          <div class="example-jp">${escapeHtml(w.example.jp)}</div>
          <div class="example-vi">${escapeHtml(w.example.vi)}</div>
          ${
            ttsOk
              ? `<div><button type="button" class="audio-btn" data-speak="${escapeHtml(w.example.jp)}">🔊 Nghe câu</button></div>`
              : ""
          }
        </div>
      </div>

      ${noteHtml}
      ${similarHtml}
    </div>
  `;
}

/* ---------- Sheet & Dialog ---------- */
function openWordSheet(word) {
  sheetPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="status-pill">${`#${word.id} · Từ ưu tiên N3`}</span>
      <button type="button" class="icon-btn" id="close-sheet-btn">Đóng</button>
    </div>
    ${buildCardBackHtml(word)}
  `;
  sheetBackdrop.classList.remove("hidden");
  sheetPanel.querySelector("#close-sheet-btn").addEventListener("click", closeSheet);
  bindDynamicCardActions(sheetPanel);
}

function closeSheet() {
  sheetBackdrop.classList.add("hidden");
  sheetPanel.innerHTML = "";
}

sheetBackdrop.addEventListener("click", (e) => {
  if (e.target === sheetBackdrop) closeSheet();
});

function showConfirmDialog({ title, message, confirmLabel = "Xác nhận", danger = false, onConfirm }) {
  dialogPanel.innerHTML = `
    <h3 style="margin:0;font-size:18px;">${escapeHtml(title)}</h3>
    <p style="margin:0;color:var(--text-muted);font-size:15px;">${escapeHtml(message)}</p>
    <div class="dialog-actions">
      <button type="button" class="btn btn-secondary" id="dialog-cancel">Hủy</button>
      <button type="button" class="btn ${danger ? "btn-danger-outline" : "btn-primary"}" id="dialog-ok">${escapeHtml(confirmLabel)}</button>
    </div>
  `;
  dialogBackdrop.classList.remove("hidden");
  dialogPanel.querySelector("#dialog-cancel").addEventListener("click", closeDialog);
  dialogPanel.querySelector("#dialog-ok").addEventListener("click", () => {
    closeDialog();
    onConfirm();
  });
}

function closeDialog() {
  dialogBackdrop.classList.add("hidden");
  dialogPanel.innerHTML = "";
}

function bindDynamicCardActions(root) {
  root.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakJapanese(btn.getAttribute("data-speak"));
    });
  });

  root.querySelectorAll("[data-similar]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const text = btn.getAttribute("data-similar") || "";
      const idMatch = text.match(/\((\d+)\)|（(\d+)）/);
      let target = null;
      if (idMatch) {
        const id = Number(idMatch[1] || idMatch[2]);
        target = WORDS.find((w) => w.id === id) || null;
      } else {
        target = WORDS.find((w) => text.includes(w.word)) || null;
      }
      if (target) {
        openWordSheet(target);
      }
    });
  });
}

/* ---------- Screen Actions ---------- */
function startBatch(isHardReview = false, customWords = null) {
  const words = customWords
    ? customWords
    : isHardReview
    ? selectHardWords(state, WORDS, 20)
    : selectBatchWords(state, WORDS, state.batchSize);

  if (words.length === 0) return;

  session = {
    isHardReview,
    batchWords: words,
    cardQueue: [...words],
    cardIndex: 0,
    cardFlipped: false,
    historyStack: [],
    quizMode: "mixed",
    quizQueue: [],
    quizIndex: 0,
    quizAnswered: false,
    selectedOption: null,
    firstPassTotal: 0,
    firstPassCorrect: 0,
    wrongWordsMap: new Map(),
  };

  screen = "study";
  render();
  if (state.settings.autoAudio) {
    speakJapanese(session.cardQueue[0].word);
  }
}

function openReviewSheet() {
  const counts = getSummaryCounts(state, WORDS);
  sheetPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <h3 style="margin:0;font-size:18px;">Chọn nhóm ôn tập</h3>
      <button type="button" class="icon-btn" id="close-review-sheet">Đóng</button>
    </div>
    <p style="margin:0;color:var(--text-muted);font-size:14px;">
      Ôn lại bằng thẻ học và làm bài trắc nghiệm như bình thường. Ưu tiên nhóm Chưa nhớ trước.
    </p>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <button type="button" class="shortcut-btn" data-rev-level="unknown" ${counts.unknown === 0 ? "disabled" : ""}>
        <span>
          <span class="status-pill unknown" style="margin-right:8px;">Chưa nhớ</span>
          <span>(${counts.unknown} từ)</span>
        </span>
        <span>›</span>
      </button>
      <button type="button" class="shortcut-btn" data-rev-level="vague" ${counts.vague === 0 ? "disabled" : ""}>
        <span>
          <span class="status-pill vague" style="margin-right:8px;">Hơi nhớ</span>
          <span>(${counts.vague} từ)</span>
        </span>
        <span>›</span>
      </button>
      <button type="button" class="shortcut-btn" data-rev-level="known" ${counts.known === 0 ? "disabled" : ""}>
        <span>
          <span class="status-pill known" style="margin-right:8px;">Đã nhớ</span>
          <span>(${counts.known} từ)</span>
        </span>
        <span>›</span>
      </button>
    </div>
  `;
  sheetBackdrop.classList.remove("hidden");
  sheetPanel.querySelector("#close-review-sheet").addEventListener("click", closeSheet);
  sheetPanel.querySelectorAll("[data-rev-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const level = btn.getAttribute("data-rev-level");
      const words = selectWordsByFamiliarity(state, WORDS, level, 20);
      closeSheet();
      if (words.length > 0) {
        startBatch(level !== "known", words);
      }
    });
  });
}

function startQuiz(customWords = null) {
  const words = customWords || session.batchWords;
  const questions = buildQuizQuestions(
    words,
    WORDS,
    session.quizMode,
    session.isHardReview
  );
  session.quizQueue = questions;
  session.quizIndex = 0;
  session.quizAnswered = false;
  session.selectedOption = null;
  session.firstPassTotal = questions.length;
  session.firstPassCorrect = 0;
  session.wrongWordsMap = new Map();
  screen = "quiz";
  render();
}

/* ---------- Renderers ---------- */
function renderHome() {
  const counts = getSummaryCounts(state, WORDS);
  const pct = Math.round((counts.mastered / counts.total) * 100);

  container.innerHTML = `
    <div class="home-header">
      <h1 class="home-title">Từ vựng JLPT N3</h1>
      <p class="home-subtitle">100 từ ưu tiên · Học thẻ & trắc nghiệm</p>
    </div>

    <div class="screen-body">
      <div class="card">
        <div class="stats-row">
          <div class="stat-box">
            <div class="stat-value">${counts.learned}/${counts.total}</div>
            <div class="stat-label">Đã học</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${counts.mastered}/${counts.total}</div>
            <div class="stat-label">Đã thuộc</div>
          </div>
        </div>
        <div class="progress-track" aria-label="Tiến độ thuộc từ">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="card">
        <div class="section-label">Số từ mỗi đợt</div>
        <div class="batch-grid">
          ${[5, 10, 15, 20]
            .map(
              (n) =>
                `<button type="button" class="batch-btn ${state.batchSize === n ? "active" : ""}" data-batch="${n}">${n}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="shortcut-grid">
        <button type="button" class="shortcut-btn" id="btn-review-groups">
          <span>
            Ôn tập (Chưa nhớ · Hơi nhớ · Đã nhớ)
            <div style="font-size:13px;font-weight:400;color:var(--text-muted);">
              Chưa nhớ: ${counts.unknown} · Hơi nhớ: ${counts.vague} · Đã nhớ: ${counts.known}
            </div>
          </span>
          <span>›</span>
        </button>
        <button type="button" class="shortcut-btn" id="btn-word-list">
          <span>Danh sách 100 từ</span>
          <span>›</span>
        </button>
        <button type="button" class="shortcut-btn" id="btn-settings">
          <span>Cài đặt & sao lưu</span>
          <span>›</span>
        </button>
      </div>
    </div>

    <div class="bottom-bar">
      <button type="button" class="btn btn-primary btn-full" id="btn-start-study">
        Bắt đầu học (${state.batchSize} từ)
      </button>
    </div>
  `;

  container.querySelectorAll("[data-batch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.batchSize = Number(btn.getAttribute("data-batch"));
      saveState(state);
      render();
    });
  });

  container.querySelector("#btn-start-study").addEventListener("click", () => startBatch(false));
  container.querySelector("#btn-review-groups").addEventListener("click", openReviewSheet);
  container.querySelector("#btn-word-list").addEventListener("click", () => {
    screen = "list";
    render();
  });
  container.querySelector("#btn-settings").addEventListener("click", () => {
    screen = "settings";
    render();
  });
}

function renderStudy() {
  const current = session.cardQueue[session.cardIndex];
  const total = session.cardQueue.length;
  const pct = Math.round(((session.cardIndex + 1) / total) * 100);
  const ttsOk = isTTSAvailable();

  const frontHtml = `
    <div class="card flashcard-front" id="card-front">
      <div class="word-main">${escapeHtml(current.word)}</div>
      ${
        ttsOk
          ? `<button type="button" class="audio-btn" data-speak="${escapeHtml(current.word)}">🔊 Nghe phát âm</button>`
          : ""
      }
      <p style="margin-top:20px;color:var(--text-muted);font-size:14px;">Chạm vào thẻ để lật xem cách đọc & nghĩa</p>
    </div>
  `;

  const backHtml = `
    <div class="card" id="card-back" style="cursor:pointer;">
      ${buildCardBackHtml(current)}
      <p style="margin:14px 0 0;text-align:center;color:var(--text-muted);font-size:14px;">Chạm vào thẻ để lật lại mặt trước</p>
    </div>
  `;

  container.innerHTML = `
    <div class="top-bar">
      <button type="button" class="icon-btn" id="btn-prev-card" ${session.historyStack.length === 0 ? "disabled" : ""}>‹ Trước</button>
      <span class="top-bar-title">Thẻ ${session.cardIndex + 1}/${total}</span>
      <button type="button" class="icon-btn" id="btn-exit-study">Thoát</button>
    </div>
    <div style="padding:0 16px 4px;">
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <div class="screen-body" id="study-body">
      ${session.cardFlipped ? backHtml : frontHtml}
    </div>

    <div class="bottom-bar">
      ${
        !session.cardFlipped
          ? `<button type="button" class="btn btn-primary btn-full" id="btn-flip-card">Xem nghĩa & cách dùng</button>`
          : `
            <div class="familiarity-bar">
              <button type="button" class="btn btn-fam btn-unknown" id="btn-fam-unknown">Chưa nhớ</button>
              <button type="button" class="btn btn-fam btn-vague" id="btn-fam-vague">Hơi nhớ</button>
              <button type="button" class="btn btn-fam btn-known" id="btn-fam-known">Đã nhớ</button>
            </div>
          `
      }
    </div>
  `;

  bindDynamicCardActions(container);

  container.querySelector("#btn-exit-study").addEventListener("click", () => {
    showConfirmDialog({
      title: "Thoát đợt học?",
      message: "Bạn có chắc muốn quay về màn hình chính không?",
      confirmLabel: "Thoát",
      onConfirm: () => {
        screen = "home";
        render();
      },
    });
  });

  container.querySelector("#btn-prev-card").addEventListener("click", () => {
    if (session.historyStack.length === 0) return;
    const prev = session.historyStack.pop();
    session.cardIndex = prev.cardIndex;
    session.cardFlipped = prev.cardFlipped;
    render();
  });

  const toggleFlip = () => {
    session.cardFlipped = !session.cardFlipped;
    if (session.cardFlipped) {
      markWordSeen(state, current.id);
    }
    render();
  };

  if (!session.cardFlipped) {
    container.querySelector("#card-front").addEventListener("click", toggleFlip);
    container.querySelector("#btn-flip-card").addEventListener("click", toggleFlip);
  } else {
    container.querySelector("#card-back").addEventListener("click", toggleFlip);
    const advance = (level) => {
      recordFamiliarity(state, current.id, level);
      session.historyStack.push({
        cardIndex: session.cardIndex,
        cardFlipped: true,
      });
      if (level === "unknown") {
        session.cardQueue.push(current);
      }
      if (session.cardIndex + 1 >= session.cardQueue.length) {
        screen = "summary";
        render();
      } else {
        session.cardIndex++;
        session.cardFlipped = false;
        render();
        if (state.settings.autoAudio) {
          speakJapanese(session.cardQueue[session.cardIndex].word);
        }
      }
    };

    container.querySelector("#btn-fam-unknown").addEventListener("click", () => advance("unknown"));
    container.querySelector("#btn-fam-vague").addEventListener("click", () => advance("vague"));
    container.querySelector("#btn-fam-known").addEventListener("click", () => advance("known"));

    // Swipe left (Đã hiểu) / right (Chưa hiểu gì) with threshold to avoid accidental triggers while scrolling
    let startX = 0;
    let startY = 0;
    const studyBody = container.querySelector("#study-body");
    studyBody.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });
    studyBody.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        advance(dx > 0 ? "unknown" : "known");
      }
    }, { passive: true });
  }
}

function renderSummary() {
  container.innerHTML = `
    <div class="top-bar">
      <button type="button" class="icon-btn" id="btn-summary-home">Trang chủ</button>
      <span class="top-bar-title">Tổng kết đợt</span>
      <span style="width:44px"></span>
    </div>

    <div class="screen-body">
      <div class="card">
        <h2 style="margin:0 0 6px;font-size:20px;">Đã xem xong ${session.batchWords.length} từ</h2>
        <p style="margin:0;color:var(--text-muted);font-size:15px;">
          Chạm vào từ bất kỳ để xem lại thẻ trước khi làm trắc nghiệm.
        </p>
      </div>

      <div class="card">
        <div class="section-label">Kiểu câu hỏi trắc nghiệm</div>
        <div class="mode-pills">
          ${Object.entries(QUIZ_MODES)
            .map(
              ([key, label]) =>
                `<button type="button" class="mode-pill ${session.quizMode === key ? "active" : ""}" data-qmode="${key}">${label}</button>`
            )
            .join("")}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${[...session.batchWords]
          .sort((a, b) => {
            const rank = { unknown: 0, vague: 1, known: 2 };
            const fa = getWordProgress(state, a.id).familiarity;
            const fb = getWordProgress(state, b.id).familiarity;
            return (rank[fa] ?? 3) - (rank[fb] ?? 3);
          })
          .map((w) => {
            const fam = getWordProgress(state, w.id).familiarity;
            const famLabel = getFamiliarityLabel(fam);
            return `
            <button type="button" class="word-row" data-open-word="${w.id}">
              <div class="word-row-main">
                <div class="word-row-jp">${escapeHtml(w.word)} ${w.hasKanji ? `<span style="font-weight:400;color:var(--text-muted);font-size:15px;">(${escapeHtml(w.reading)})</span>` : ""}</div>
                <div class="word-row-vi">${escapeHtml(w.meaning)}</div>
              </div>
              ${famLabel ? `<span class="status-pill ${fam}">${famLabel}</span>` : `<span style="color:var(--text-muted);">›</span>`}
            </button>
          `;
          })
          .join("")}
      </div>
    </div>

    <div class="bottom-bar">
      <button type="button" class="btn btn-primary btn-full" id="btn-start-quiz">Làm trắc nghiệm (${session.batchWords.length} câu)</button>
    </div>
  `;

  container.querySelector("#btn-summary-home").addEventListener("click", () => {
    screen = "home";
    render();
  });

  container.querySelectorAll("[data-qmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.quizMode = btn.getAttribute("data-qmode");
      render();
    });
  });

  container.querySelectorAll("[data-open-word]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-open-word"));
      const w = WORDS.find((x) => x.id === id);
      if (w) openWordSheet(w);
    });
  });

  container.querySelector("#btn-start-quiz").addEventListener("click", () => startQuiz());
}

function renderQuiz() {
  const q = session.quizQueue[session.quizIndex];
  const total = session.quizQueue.length;
  const pct = Math.round(((session.quizIndex + 1) / total) * 100);
  const w = q.word;

  let questionHtml = "";
  if (q.type === "reading") {
    questionHtml = `
      <div class="quiz-word-hero">${escapeHtml(w.word)}</div>
      <div class="quiz-prompt" style="font-size:18px;text-align:center;">
        ${highlightTargetInExample(w.example.jp, w.word)}
      </div>
    `;
  } else if (q.type === "meaning") {
    questionHtml = `
      <div class="quiz-word-hero">${escapeHtml(w.word)}</div>
      ${
        w.hasKanji && state.settings.showFurigana
          ? `<div style="text-align:center;color:var(--text-muted);font-size:17px;">${escapeHtml(w.reading)}</div>`
          : ""
      }
      <p style="text-align:center;color:var(--text-muted);margin:6px 0 0;font-size:15px;">Chọn nghĩa tiếng Việt đúng:</p>
    `;
  } else {
    questionHtml = `
      <div class="quiz-prompt">
        ${formatClozeSentence(w.cloze.sentence, session.quizAnswered ? w.cloze.answer : null)}
      </div>
    `;
  }

  const optionsHtml = q.options
    .map((opt) => {
      let cls = "option-btn";
      let mark = "";
      if (session.quizAnswered) {
        if (opt === q.correctAnswer) {
          cls += " correct";
          mark = "✓";
        } else if (opt === session.selectedOption) {
          cls += " wrong";
          mark = "✗";
        }
      }
      return `
        <button type="button" class="${cls}" data-option="${escapeHtml(opt)}" ${session.quizAnswered ? "disabled" : ""}>
          <span>${escapeHtml(opt)}</span>
          <span style="font-weight:800;">${mark}</span>
        </button>
      `;
    })
    .join("");

  const isCorrect = session.selectedOption === q.correctAnswer;
  const feedbackHtml = session.quizAnswered
    ? `
      <div class="card quiz-feedback">
        <div class="feedback-banner ${isCorrect ? "ok" : "err"}">
          ${isCorrect ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án: ${escapeHtml(q.correctAnswer)}`}
        </div>
        <div class="example-box">
          <div class="example-jp">
            ${
              q.type === "cloze"
                ? formatClozeSentence(w.cloze.sentence, w.cloze.answer)
                : escapeHtml(w.example.jp)
            }
          </div>
          ${q.type !== "cloze" ? `<div class="example-vi">${escapeHtml(w.example.vi)}</div>` : ""}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong>${escapeHtml(w.word)}</strong> ${w.hasKanji ? `(${escapeHtml(w.reading)})` : ""}
            <div style="font-size:15px;color:var(--text-muted);">${escapeHtml(w.meaning)}</div>
          </div>
          <button type="button" class="icon-btn" id="btn-quiz-view-card">Xem thẻ</button>
        </div>
      </div>
    `
    : "";

  container.innerHTML = `
    <div class="top-bar">
      <button type="button" class="icon-btn" id="btn-exit-quiz">Thoát</button>
      <span class="top-bar-title">Câu ${session.quizIndex + 1}/${total}</span>
      <span style="width:44px"></span>
    </div>
    <div style="padding:0 16px 4px;">
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <div class="screen-body">
      <div style="display:flex;gap:8px;align-items:center;">
        <span class="quiz-type-badge">${escapeHtml(q.typeLabel)}</span>
        ${q.isRetry ? `<span class="status-pill hard">Làm lại</span>` : ""}
      </div>

      <div class="card">${questionHtml}</div>

      <div class="quiz-options">${optionsHtml}</div>

      ${feedbackHtml}
    </div>

    ${
      session.quizAnswered
        ? `<div class="bottom-bar"><button type="button" class="btn btn-primary btn-full" id="btn-quiz-next">${session.quizIndex + 1 >= total ? "Xem kết quả" : "Tiếp"}</button></div>`
        : ""
    }
  `;

  container.querySelector("#btn-exit-quiz").addEventListener("click", () => {
    showConfirmDialog({
      title: "Dừng làm trắc nghiệm?",
      message: "Bạn có muốn quay về màn hình chính không?",
      confirmLabel: "Thoát",
      onConfirm: () => {
        screen = "home";
        render();
      },
    });
  });

  if (!session.quizAnswered) {
    container.querySelectorAll("[data-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-option");
        const correct = chosen === q.correctAnswer;
        session.quizAnswered = true;
        session.selectedOption = chosen;

        if (!q.isRetry) {
          recordQuizResult(state, w.id, correct);
          if (correct) {
            session.firstPassCorrect++;
          } else {
            session.wrongWordsMap.set(w.id, { word: w, q });
            // Re-queue wrong question exactly once at the end with shuffled options
            session.quizQueue.push({
              ...q,
              options: shuffleArray(q.options),
              isRetry: true,
            });
          }
        }
        render();
      });
    });
  } else {
    container.querySelector("#btn-quiz-view-card").addEventListener("click", () => {
      openWordSheet(w);
    });
    container.querySelector("#btn-quiz-next").addEventListener("click", () => {
      if (session.quizIndex + 1 >= session.quizQueue.length) {
        screen = "results";
        render();
      } else {
        session.quizIndex++;
        session.quizAnswered = false;
        session.selectedOption = null;
        render();
      }
    });
  }
}

function renderResults() {
  const wrongList = Array.from(session.wrongWordsMap.values());
  const score = session.firstPassCorrect;
  const total = session.firstPassTotal;
  const ratio = total > 0 ? score / total : 0;

  let remark = "Tiếp tục phát huy nhé!";
  if (ratio === 1) remark = "Xuất sắc! Bạn đúng toàn bộ ngay lần đầu.";
  else if (ratio >= 0.8) remark = "Rất tốt! Chỉ còn vài từ cần ôn lại.";
  else if (ratio >= 0.5) remark = "Khá ổn! Hãy xem lại các từ sai bên dưới.";
  else remark = "Đừng lo, ôn lại thẻ rồi làm lại nhé!";

  container.innerHTML = `
    <div class="top-bar">
      <span style="width:44px"></span>
      <span class="top-bar-title">Kết quả</span>
      <span style="width:44px"></span>
    </div>

    <div class="screen-body">
      <div class="card" style="text-align:center;">
        <div style="font-size:40px;font-weight:800;color:var(--primary);">${score}/${total}</div>
        <p style="margin:6px 0 0;font-size:16px;font-weight:600;">${escapeHtml(remark)}</p>
      </div>

      ${
        wrongList.length > 0
          ? `<div class="card">
              <div class="section-label">Các từ cần chú ý (${wrongList.length})</div>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${wrongList
                  .map(
                    ({ word, q }) => `
                  <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
                    <div style="font-weight:700;font-size:17px;">${escapeHtml(word.word)} ${word.hasKanji ? `(${escapeHtml(word.reading)})` : ""}</div>
                    <div style="font-size:15px;color:var(--text-muted);">${escapeHtml(word.meaning)}</div>
                    <div style="font-size:14px;color:var(--success);margin-top:2px;">Đáp án: ${escapeHtml(q.correctAnswer)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <div class="shortcut-grid">
        ${
          wrongList.length > 0
            ? `
            <button type="button" class="btn btn-secondary btn-full" id="btn-retry-wrong">Làm lại câu sai (${wrongList.length})</button>
            <button type="button" class="btn btn-secondary btn-full" id="btn-review-wrong-cards">Xem lại thẻ từ sai</button>
          `
            : ""
        }
        <button type="button" class="btn btn-primary btn-full" id="btn-next-batch">Học đợt tiếp</button>
        <button type="button" class="btn btn-secondary btn-full" id="btn-results-home">Về màn hình chính</button>
      </div>
    </div>
  `;

  if (wrongList.length > 0) {
    container.querySelector("#btn-retry-wrong").addEventListener("click", () => {
      startQuiz(wrongList.map((x) => x.word));
    });
    container.querySelector("#btn-review-wrong-cards").addEventListener("click", () => {
      session.batchWords = wrongList.map((x) => x.word);
      session.cardQueue = [...session.batchWords];
      session.cardIndex = 0;
      session.cardFlipped = false;
      session.historyStack = [];
      screen = "study";
      render();
    });
  }

  container.querySelector("#btn-next-batch").addEventListener("click", () => startBatch(false));
  container.querySelector("#btn-results-home").addEventListener("click", () => {
    screen = "home";
    render();
  });
}

function renderList() {
  const q = listQuery.trim().toLowerCase();
  const filtered = WORDS.filter((w) => {
    const prog = getWordProgress(state, w.id);
    const status = getWordStatus(prog);
    if (listFilter === "unknown" && prog.familiarity !== "unknown") return false;
    else if (listFilter === "vague" && prog.familiarity !== "vague") return false;
    else if (listFilter === "known" && prog.familiarity !== "known") return false;
    else if (["new", "learning", "mastered", "hard"].includes(listFilter) && status !== listFilter) return false;
    if (!q) return true;
    return (
      w.word.toLowerCase().includes(q) ||
      w.reading.toLowerCase().includes(q) ||
      w.meaning.toLowerCase().includes(q) ||
      w.hanViet.toLowerCase().includes(q)
    );
  });

  container.innerHTML = `
    <div class="top-bar">
      <button type="button" class="icon-btn" id="btn-list-back">‹ Trang chủ</button>
      <span class="top-bar-title">Danh sách 100 từ</span>
      <span style="width:44px"></span>
    </div>

    <div class="screen-body">
      <input
        type="search"
        class="search-input"
        id="word-search"
        placeholder="Tìm theo kanji, kana hoặc nghĩa..."
        value="${escapeHtml(listQuery)}"
      />

      <div class="mode-pills">
        ${[
          ["all", "Tất cả"],
          ["unknown", "Chưa nhớ"],
          ["vague", "Hơi nhớ"],
          ["known", "Đã nhớ"],
          ["new", "Mới"],
          ["learning", "Đang học"],
          ["mastered", "Đã thuộc"],
          ["hard", "Khó"],
        ]
          .map(
            ([k, label]) =>
              `<button type="button" class="mode-pill ${listFilter === k ? "active" : ""}" data-lfilter="${k}">${label}</button>`
          )
          .join("")}
      </div>

      <div style="font-size:14px;color:var(--text-muted);">${filtered.length} từ</div>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${filtered
          .map((w) => {
            const prog = getWordProgress(state, w.id);
            const st = getWordStatus(prog);
            const fam = prog.familiarity;
            const pillClass = fam === "unknown" || fam === "vague" ? fam : st;
            const pillText = fam === "unknown" || fam === "vague" ? getFamiliarityLabel(fam) : getStatusLabel(st);
            return `
              <button type="button" class="word-row" data-word-id="${w.id}">
                <div class="word-row-main">
                  <div class="word-row-jp">${w.id}. ${escapeHtml(w.word)} ${w.hasKanji ? `<span style="font-weight:400;color:var(--text-muted);font-size:14px;">(${escapeHtml(w.reading)})</span>` : ""}</div>
                  <div class="word-row-vi">${escapeHtml(w.meaning)}</div>
                </div>
                <span class="status-pill ${pillClass}">${pillText}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  container.querySelector("#btn-list-back").addEventListener("click", () => {
    screen = "home";
    render();
  });

  const searchInput = container.querySelector("#word-search");
  searchInput.addEventListener("input", (e) => {
    listQuery = e.target.value;
    const pos = searchInput.selectionStart;
    render();
    const nextInput = container.querySelector("#word-search");
    nextInput.focus();
    nextInput.setSelectionRange(pos, pos);
  });

  container.querySelectorAll("[data-lfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      listFilter = btn.getAttribute("data-lfilter");
      render();
    });
  });

  container.querySelectorAll("[data-word-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-word-id"));
      const w = WORDS.find((x) => x.id === id);
      if (w) openWordSheet(w);
    });
  });
}

function renderSettings() {
  container.innerHTML = `
    <div class="top-bar">
      <button type="button" class="icon-btn" id="btn-settings-back">‹ Trang chủ</button>
      <span class="top-bar-title">Cài đặt</span>
      <span style="width:44px"></span>
    </div>

    <div class="screen-body">
      <div class="card">
        <div class="setting-row">
          <div>
            <div style="font-weight:600;">Tự phát âm khi mở thẻ</div>
            <div style="font-size:14px;color:var(--text-muted);">iOS có thể yêu cầu bấm nút loa lần đầu</div>
          </div>
          <input type="checkbox" class="toggle-switch" id="set-auto-audio" ${state.settings.autoAudio ? "checked" : ""} />
        </div>

        <div class="setting-row">
          <div style="font-weight:600;">Hiện âm Hán Việt</div>
          <input type="checkbox" class="toggle-switch" id="set-hanviet" ${state.settings.showHanViet ? "checked" : ""} />
        </div>

        <div class="setting-row">
          <div style="font-weight:600;">Hiện furigana</div>
          <input type="checkbox" class="toggle-switch" id="set-furigana" ${state.settings.showFurigana ? "checked" : ""} />
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:600;">Thứ tự chọn từ</div>
            <div style="font-size:14px;color:var(--text-muted);">${state.settings.orderMode === "list" ? "Theo danh sách (1 → 100)" : "Xáo trộn ngẫu nhiên"}</div>
          </div>
          <button type="button" class="icon-btn" id="set-order-mode">
            ${state.settings.orderMode === "list" ? "Danh sách" : "Xáo trộn"}
          </button>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="section-label">Sao lưu tiến độ</div>
        <button type="button" class="btn btn-secondary btn-full" id="btn-export">Xuất tiến độ (JSON)</button>
        <button type="button" class="btn btn-secondary btn-full" id="btn-import">Nhập tiến độ từ file</button>
      </div>

      <div class="card">
        <button type="button" class="btn btn-danger-outline btn-full" id="btn-reset-all">Đặt lại toàn bộ tiến độ</button>
      </div>
    </div>
  `;

  container.querySelector("#btn-settings-back").addEventListener("click", () => {
    screen = "home";
    render();
  });

  container.querySelector("#set-auto-audio").addEventListener("change", (e) => {
    state.settings.autoAudio = e.target.checked;
    saveState(state);
  });

  container.querySelector("#set-hanviet").addEventListener("change", (e) => {
    state.settings.showHanViet = e.target.checked;
    saveState(state);
  });

  container.querySelector("#set-furigana").addEventListener("change", (e) => {
    state.settings.showFurigana = e.target.checked;
    saveState(state);
  });

  container.querySelector("#set-order-mode").addEventListener("click", () => {
    state.settings.orderMode = state.settings.orderMode === "list" ? "shuffle" : "list";
    saveState(state);
    render();
  });

  container.querySelector("#btn-export").addEventListener("click", () => {
    const blob = new Blob([exportStateJson(state)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jlpt-n3-tien-do.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  container.querySelector("#btn-import").addEventListener("click", () => {
    importFileInput.value = "";
    importFileInput.click();
  });

  container.querySelector("#btn-reset-all").addEventListener("click", () => {
    showConfirmDialog({
      title: "Đặt lại tiến độ?",
      message: "Toàn bộ lịch sử học và trắc nghiệm sẽ bị xóa.",
      confirmLabel: "Tiếp tục",
      danger: true,
      onConfirm: () => {
        showConfirmDialog({
          title: "Xác nhận lần cuối",
          message: "Hành động này không thể hoàn tác. Bạn chắc chắn muốn xóa?",
          confirmLabel: "Xóa toàn bộ",
          danger: true,
          onConfirm: () => {
            state = createInitialState();
            saveState(state);
            render();
          },
        });
      },
    });
  });
}

importFileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    state = importStateJson(text);
    render();
    showConfirmDialog({
      title: "Nhập thành công",
      message: "Tiến độ học đã được khôi phục.",
      confirmLabel: "Đóng",
      onConfirm: () => {},
    });
  } catch (err) {
    showConfirmDialog({
      title: "Không thể nhập file",
      message: err.message || "Tệp không đúng định dạng.",
      confirmLabel: "Đóng",
      onConfirm: () => {},
    });
  }
});

function render() {
  switch (screen) {
    case "study":
      renderStudy();
      break;
    case "summary":
      renderSummary();
      break;
    case "quiz":
      renderQuiz();
      break;
    case "results":
      renderResults();
      break;
    case "list":
      renderList();
      break;
    case "settings":
      renderSettings();
      break;
    default:
      renderHome();
  }
}

render();

let japaneseVoice = null;
let ttsAvailable = false;
let initialized = false;
const listeners = new Set();

function detectVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    ttsAvailable = false;
    japaneseVoice = null;
    return;
  }
  const voices = window.speechSynthesis.getVoices() || [];
  japaneseVoice =
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja")) || null;
  // On iOS Safari, getVoices() may initially return [] before first utterance or voiceschanged,
  // or speechSynthesis itself works with lang="ja-JP" when voices list is empty on first load.
  // If voices are loaded and none is Japanese, hide the button per Spec 11.7.
  ttsAvailable = voices.length === 0 ? true : Boolean(japaneseVoice);
  listeners.forEach((cb) => cb(ttsAvailable));
}

export function initTTS() {
  if (initialized) return;
  initialized = true;
  detectVoice();
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.addEventListener?.("voiceschanged", detectVoice);
  }
}

export function isTTSAvailable() {
  return ttsAvailable;
}

export function onTTSChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function speakJapanese(text) {
  if (!ttsAvailable || !text || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    if (japaneseVoice) utter.voice = japaneseVoice;
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech errors silently
  }
}

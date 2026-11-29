#!/usr/bin/env python3
"""Parse 'Dữ liệu 100 từ JLPT N3 (bản rà soát).md' into data/words.js, data/words.json,
and data/reading_distractors_review.md."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Dữ liệu 100 từ JLPT N3 (bản rà soát).md"
OUT_JS = ROOT / "data" / "words.js"
OUT_JSON = ROOT / "data" / "words.json"
OUT_REVIEW = ROOT / "data" / "reading_distractors_review.md"

DAKUTEN_SWAPS = {
    "か": "が", "き": "ぎ", "く": "ぐ", "け": "げ", "こ": "ご",
    "が": "か", "ぎ": "き", "ぐ": "く", "げ": "け", "ご": "こ",
    "さ": "ざ", "し": "じ", "す": "ず", "せ": "ぜ", "そ": "ぞ",
    "ざ": "さ", "じ": "し", "ず": "す", "ぜ": "せ", "ぞ": "そ",
    "た": "だ", "ち": "ぢ", "つ": "づ", "て": "で", "と": "ど",
    "だ": "た", "ぢ": "ち", "づ": "つ", "で": "て", "ど": "と",
    "は": "ば", "ひ": "び", "ふ": "ぶ", "へ": "べ", "ほ": "ぼ",
    "ば": "は", "び": "ひ", "ぶ": "ふ", "べ": "へ", "ぼ": "ほ",
    "ぱ": "は", "ぴ": "ひ", "ぷ": "ふ", "ぺ": "へ", "ぽ": "ほ",
}

O_ROW = set("こそとのほもよろをごぞどぼぽお")
U_ROW = set("くすつぬふむゆるぐずづぶぷうゅ")
E_ROW = set("けせてねへめれげぜでべぺえ")
I_ROW = set("きしちにひみりぎじぢびぴい")
A_ROW = set("かさたなはまやらわがざだばぱあゃ")
TSU_TARGETS = set("かきくけこさしすせそたちつてとはひふへほぱぴぷぺぽ")


def generate_reading_distractors(reading: str) -> list[str]:
    """Generate 3 plausible JLPT-style hiragana reading distractors."""
    candidates: list[str] = []

    def add(c: str) -> None:
        if c and c != reading and c not in candidates:
            # Ensure no leading っ or double っっ
            if not c.startswith("っ") and "っっ" not in c and "んっ" not in c:
                candidates.append(c)

    # 1. Long vowel additions / removals
    for i, ch in enumerate(reading):
        if ch == "う" and i > 0 and (reading[i - 1] in O_ROW or reading[i - 1] in U_ROW):
            add(reading[:i] + reading[i + 1:])
        elif ch == "い" and i > 0 and (reading[i - 1] in E_ROW or reading[i - 1] in I_ROW):
            add(reading[:i] + reading[i + 1:])
        elif ch in O_ROW or ch in U_ROW:
            if i + 1 >= len(reading) or reading[i + 1] != "う":
                add(reading[:i + 1] + "う" + reading[i + 1:])
        elif ch in E_ROW:
            if i + 1 >= len(reading) or reading[i + 1] != "い":
                add(reading[:i + 1] + "い" + reading[i + 1:])

    # 2. Small tsu (っ) toggle
    if "っ" in reading:
        add(reading.replace("っ", "", 1))
    else:
        for i in range(1, len(reading)):
            if reading[i] in TSU_TARGETS and reading[i - 1] not in ("っ", "ん"):
                add(reading[:i] + "っ" + reading[i:])

    # 3. Dakuten / handakuten swap
    for i, ch in enumerate(reading):
        if ch in DAKUTEN_SWAPS:
            add(reading[:i] + DAKUTEN_SWAPS[ch] + reading[i + 1:])

    # 4. Small ya/yu/yo <-> full or yoon variations
    yoon_swaps = [
        ("しゃ", "さ"), ("しゅ", "す"), ("しょ", "そ"),
        ("ちゃ", "た"), ("ちゅ", "つ"), ("ちょ", "と"),
        ("じゃ", "ざ"), ("じゅ", "ず"), ("じょ", "ぞ"),
        ("きゅう", "きゅ"), ("しゅう", "しゅ"), ("ちゅう", "ちゅ"),
        ("きょう", "きょ"), ("しょう", "しょ"), ("ちょう", "ちょ"),
        ("りょう", "りょ"), ("じょう", "じょ"), ("ひょう", "ひょ"),
        ("きょ", "きょう"), ("しょ", "しょう"), ("ちょ", "ちょう"),
        ("じょ", "じょう"), ("りょ", "りょう"),
    ]
    for a, b in yoon_swaps:
        if a in reading:
            add(reading.replace(a, b, 1))

    # 5. Fallback: kana vowel/row neighbor for short words if fewer than 3
    if len(candidates) < 3:
        neighbor_swaps = {
            "ま": "め", "み": "め", "む": "も", "め": "ま", "も": "ま",
            "な": "ね", "に": "ね", "ぬ": "の", "ね": "な", "の": "な",
            "ら": "れ", "り": "れ", "る": "ろ", "れ": "ら", "ろ": "ら",
            "あ": "お", "い": "え", "う": "お", "え": "い", "お": "あ",
            "や": "よ", "ゆ": "よ", "よ": "ゆ", "わ": "は",
        }
        for i, ch in enumerate(reading):
            if ch in neighbor_swaps:
                add(reading[:i] + neighbor_swaps[ch] + reading[i + 1:])
            if ch in A_ROW and i + 1 < len(reading):
                add(reading[:i + 1] + "あ" + reading[i + 1:])
            if ch in I_ROW:
                add(reading[:i + 1] + "い" + reading[i + 1:])

    return candidates[:3]


def parse_words() -> list[dict]:
    text = SRC.read_text(encoding="utf-8")
    c_part = text.split("## C. Nội dung 100 thẻ")[1]
    entries = re.split(r"\n(?=\*\*\d+\.)", c_part.strip())

    words: list[dict] = []
    for entry in entries:
        lines = [l.strip() for l in entry.strip().splitlines() if l.strip()]
        header = lines[0]
        m = re.match(
            r"^\*\*(\d+)\.\s+(.+?)\*\*\s+—\s+(.+?)\s+—\s+(.+?)\s+—\s+(.+)$",
            header,
        )
        if not m:
            raise ValueError(f"Cannot parse header: {header}")

        word_id = int(m.group(1))
        word_raw = m.group(2).strip()
        han_viet_raw = m.group(3).strip()
        pos = m.group(4).strip()
        meaning = m.group(5).strip()

        wm = re.match(r"^(.+?)（(.+?)）$", word_raw)
        if wm:
            word = wm.group(1).strip()
            reading = wm.group(2).strip()
        else:
            word = word_raw
            reading = word_raw

        has_kanji = bool(re.search(r"[\u4e00-\u9faf々]", word))
        han_viet = "" if han_viet_raw == "—" else han_viet_raw

        kanji_parts = []
        if has_kanji and han_viet:
            kanjis = re.findall(r"[\u4e00-\u9faf々]", word)
            hv_syllables = han_viet.split()
            for k, hv_s in zip(kanjis, hv_syllables):
                kanji_parts.append({"kanji": k, "hanViet": hv_s.lower()})

        collocations: list[str] = []
        example_jp = ""
        example_vi = ""
        cloze_sentence = ""
        cloze_answer = ""
        cloze_distractors: list[str] = []
        note = ""
        similar_raw = ""

        for line in lines[1:]:
            if line.startswith("- Cụm:"):
                val = line.split(":", 1)[1].strip()
                collocations = [c.strip() for c in val.split("／") if c.strip()]
            elif line.startswith("- VD:"):
                val = line.split(":", 1)[1].strip()
                parts = val.split("—", 1)
                example_jp = parts[0].strip()
                example_vi = parts[1].strip() if len(parts) > 1 else ""
            elif line.startswith("- Điền:"):
                val = line.split(":", 1)[1].strip()
                cm = re.match(r"^(.+?)\s*→\s*(.+?)\s*｜\s*sai:\s*(.+)$", val)
                if not cm:
                    raise ValueError(f"Cannot parse cloze line in #{word_id}: {line}")
                cloze_sentence = cm.group(1).strip()
                cloze_answer = cm.group(2).strip()
                cloze_distractors = [d.strip() for d in cm.group(3).split("・") if d.strip()]
                if len(cloze_distractors) != 3:
                    raise ValueError(f"Expected 3 cloze distractors in #{word_id}: {cloze_distractors}")
            elif line.startswith("- Lưu ý:"):
                note = line.split(":", 1)[1].strip()
            elif line.startswith("- Gần nghĩa:") or line.startswith("- Dễ nhầm:"):
                similar_raw = line.split(":", 1)[1].strip()

        reading_distractors = generate_reading_distractors(reading) if has_kanji else []
        if has_kanji and len(reading_distractors) != 3:
            raise ValueError(f"Could not generate 3 reading distractors for #{word_id} {word} ({reading})")

        words.append({
            "id": word_id,
            "word": word,
            "reading": reading,
            "hasKanji": has_kanji,
            "hanViet": han_viet,
            "kanjiParts": kanji_parts,
            "pos": pos,
            "meaning": meaning,
            "collocations": collocations,
            "example": {"jp": example_jp, "vi": example_vi},
            "cloze": {
                "sentence": cloze_sentence,
                "answer": cloze_answer,
                "distractors": cloze_distractors,
            },
            "readingDistractors": reading_distractors,
            "note": note,
            "similar": similar_raw,
        })

    return words


def main() -> None:
    words = parse_words()
    OUT_JS.parent.mkdir(parents=True, exist_ok=True)

    OUT_JSON.write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    OUT_JS.write_text(
        "// Auto-generated from 'Dữ liệu 100 từ JLPT N3 (bản rà soát).md'\n"
        f"export const WORDS = {json.dumps(words, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )

    review_lines = [
        "# Danh sách đáp án sai Dạng A — Cách đọc (読み)",
        "",
        "Tài liệu xuất tự động để người dùng duyệt trước khi chốt (theo Spec mục 8).",
        "",
        "| ID | Từ | Đáp án đúng | 3 đáp án sai |",
        "|---:|---|---|---|",
    ]
    for w in words:
        if w["hasKanji"]:
            review_lines.append(
                f"| {w['id']} | {w['word']} | {w['reading']} | {' ・ '.join(w['readingDistractors'])} |"
            )
    OUT_REVIEW.write_text("\n".join(review_lines) + "\n", encoding="utf-8")
    print(f"Generated {len(words)} words -> {OUT_JS.name}, {OUT_JSON.name}, {OUT_REVIEW.name}")


if __name__ == "__main__":
    main()

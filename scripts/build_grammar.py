#!/usr/bin/env python3
"""Parse 'Dữ_liệu_25_mẫu_ngữ_pháp_N3.md' into data/grammar.js and data/grammar.json."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Dữ_liệu_25_mẫu_ngữ_pháp_N3.md"
OUT_JS = ROOT / "data" / "grammar.js"
OUT_JSON = ROOT / "data" / "grammar.json"

GROUP_NAMES = {
    "A": "Chia động từ",
    "B": "Điều kiện",
    "C": "Phỏng đoán & truyền đạt",
    "D": "Hành động & trạng thái",
    "E": "Mẫu câu thường gặp",
}


def get_group(num: int) -> str:
    if 1 <= num <= 5:
        return "A"
    if 6 <= num <= 9:
        return "B"
    if 10 <= num <= 14:
        return "C"
    if 15 <= num <= 19:
        return "D"
    return "E"


def mask_pattern_in_example(sentence: str, pattern: str) -> str:
    """Create a masked version of an example sentence for Groups B-E card front."""
    clean = re.split(r"[（(]", pattern)[0]
    parts = [p.strip().lstrip("〜~") for p in re.split(r"[／/]", clean) if p.strip()]
    parts.sort(key=len, reverse=True)
    for p in parts:
        variants = [p]
        if p.startswith("て"):
            variants.append("で" + p[1:])
        # Add common conjugated stems for auxiliary/compound patterns
        stem_map = {
            "わけではない": ["わけではありません", "わけではない"],
            "ておく": ["ておきます", "ておいた", "ておく", "でおきます", "でおいた", "でおく"],
            "てしまう": ["てしまった", "てしまいました", "てしまう", "でしまった", "でしまう"],
            "てくる": ["てきた", "てきました", "てきます", "てくる", "できた", "でてきた"],
            "ていく": ["ていった", "ていきます", "ていく", "でいった", "でいく"],
            "ことにする": ["ことにしました", "ことにした", "ことにします", "ことにする"],
            "ことになる": ["ことになりました", "ことになった", "ことになります", "ことになる"],
            "ようにする": ["ようにしています", "ようにしました", "ようにした", "ようにする"],
            "ようになる": ["ようになりました", "ようになった", "ようになります", "ようになる"],
            "ように言う": ["ように言われました", "ように言われた", "ように言った", "ように言う"],
        }
        if p in stem_map:
            variants = stem_map[p] + variants
        for v in variants:
            if v and v in sentence:
                return sentence.replace(v, "〇〇〇", 1)
            if len(v) >= 2 and v.endswith(("だ", "る", "い")):
                stem = v[:-1]
                if stem and stem in sentence:
                    return sentence.replace(stem, "〇〇〇", 1)
    return sentence


def parse_grammar() -> tuple[dict, list[dict]]:
    text = SRC.read_text(encoding="utf-8")
    c_part = text.split("## C. Nội dung 25 mẫu")[1]

    # Parse 5-form summary table
    table_match = re.search(
        r"#### Bảng tổng hợp 5 thể.*?\n\n(\|.*?\n(?:\|.*?\n)+)\n\*\*Cách nhớ nhanh:\*\*\s*(.+)",
        c_part,
    )
    summary_table = {"headers": [], "rows": [], "quickTip": ""}
    if table_match:
        table_lines = [l.strip() for l in table_match.group(1).strip().splitlines() if l.strip()]
        headers = [c.strip() for c in table_lines[0].strip("|").split("|")]
        rows = []
        for rline in table_lines[2:]:
            rows.append([c.strip() for c in rline.strip("|").split("|")])
        summary_table = {
            "headers": headers,
            "rows": rows,
            "quickTip": table_match.group(2).strip(),
        }

    entries = re.split(r"\n(?=#### G\d+\.)", c_part)
    patterns: list[dict] = []

    for entry in entries[1:]:
        lines = entry.strip().splitlines()
        header = lines[0].strip()
        hm = re.match(r"^####\s+(G(\d+))\.\s+(.+?)\s*[—–-]\s*(.+)$", header)
        if not hm:
            raise ValueError(f"Cannot parse grammar header: {header}")

        gid = hm.group(1)
        num = int(hm.group(2))
        group = get_group(num)
        pattern_raw = hm.group(3).strip()
        vi_name = hm.group(4).strip()

        pm = re.match(r"^(.+?)（([^）]+)）$", pattern_raw)
        if pm and group == "A":
            pattern = pm.group(1).strip()
            reading = pm.group(2).strip()
        else:
            pattern = pattern_raw
            reading = ""

        # Split top-level bullet sections: "- **Field:** ..."
        clean_lines = [l for l in lines[1:] if not l.strip().startswith("### ") and l.strip() != "---"]
        body = "\n".join(clean_lines)
        sections = re.split(r"\n(?=- \*\*[^*]+:\*\*)", "\n" + body.strip())

        meaning = ""
        formation: list[str] = []
        sentence_pattern = ""
        examples: list[dict] = []
        verb_group_examples: dict[str, list[dict]] = {}
        note = ""
        tip = ""
        try_conjugate: list[str] = []
        cloze = {"sentence": "", "answer": "", "distractors": []}
        conjugation_questions: list[dict] = []

        for sec in sections:
            sec = sec.strip()
            if not sec:
                continue
            sm = re.match(r"^- \*\*(.+?):\*\*\s*(.*)$", sec, flags=re.S)
            if not sm:
                continue
            fname = sm.group(1).strip()
            fval = sm.group(2).strip()

            if fname == "Ý nghĩa":
                meaning = fval
            elif fname in ("Cách tạo", "Cách nối"):
                flines = [re.sub(r"^\s*-\s*", "", l).strip() for l in fval.splitlines() if l.strip()]
                formation = flines
            elif fname == "Mẫu câu":
                sentence_pattern = fval
            elif fname == "Ví dụ":
                for vl in fval.splitlines():
                    vl = vl.strip()
                    vm = re.match(r"^\d+\.\s*(.+?)\s+—\s+(.+)$", vl)
                    if vm:
                        examples.append({"jp": vm.group(1).strip(), "vi": vm.group(2).strip()})
            elif fname == "Ví dụ theo nhóm động từ":
                cur_grp = None
                for vl in fval.splitlines():
                    vl = vl.strip()
                    gm = re.match(r"^-\s*\*\*(Nhóm \d):\*\*$", vl)
                    if gm:
                        cur_grp = gm.group(1)
                        verb_group_examples[cur_grp] = []
                    elif cur_grp:
                        em = re.match(r"^-\s*(.+?):\s*(.+?)\s+—\s+(.+)$", vl)
                        if em:
                            verb_group_examples[cur_grp].append({
                                "pair": em.group(1).strip(),
                                "jp": em.group(2).strip(),
                                "vi": em.group(3).strip(),
                            })
            elif fname == "Lưu ý / dễ nhầm":
                note = fval
            elif fname == "Mẹo nhận biết khi đọc/nghe":
                tip = fval
            elif fname == "Chia thử":
                try_conjugate = [v.strip() for v in fval.split("・") if v.strip()]
            elif fname == "Câu điền":
                clines = [l.strip() for l in fval.splitlines() if l.strip()]
                sent = clines[0]
                ans = ""
                dist: list[str] = []
                for cl in clines[1:]:
                    if cl.startswith("- Đáp án:"):
                        ans = cl.split(":", 1)[1].strip()
                    elif cl.startswith("- Sai:"):
                        dist = [d.strip() for d in cl.split(":", 1)[1].split("/") if d.strip()]
                if not sent or not ans or len(dist) != 3:
                    raise ValueError(f"Invalid Câu điền in {gid}: {clines}")
                cloze = {"sentence": sent, "answer": ans, "distractors": dist}
            elif fname == "Câu hỏi chia động từ":
                for ql in fval.splitlines():
                    ql = ql.strip()
                    if not ql or ql == "---":
                        continue
                    qm = re.match(
                        r"^\d+\.\s*(.+?)\.\s*Đáp án:\s*(.+?)\.\s*Sai:\s*(.+)$",
                        ql,
                    )
                    if not qm:
                        raise ValueError(f"Invalid Câu hỏi chia động từ in {gid}: {ql}")
                    dist = [d.strip() for d in qm.group(3).split("/") if d.strip()]
                    if len(dist) != 3:
                        raise ValueError(f"Expected 3 distractors in {gid}: {dist}")
                    conjugation_questions.append({
                        "prompt": qm.group(1).strip(),
                        "answer": qm.group(2).strip(),
                        "distractors": dist,
                    })

        masked_front = ""
        if group != "A" and examples:
            masked_front = mask_pattern_in_example(examples[0]["jp"], pattern)

        patterns.append({
            "id": gid,
            "num": num,
            "group": group,
            "groupName": GROUP_NAMES[group],
            "pattern": pattern,
            "reading": reading,
            "viName": vi_name,
            "meaning": meaning,
            "formation": formation,
            "sentencePattern": sentence_pattern,
            "examples": examples,
            "maskedFrontExample": masked_front,
            "verbGroupExamples": verb_group_examples,
            "note": note,
            "tip": tip,
            "tryConjugate": try_conjugate,
            "cloze": cloze,
            "conjugationQuestions": conjugation_questions,
        })

    return summary_table, patterns


def main() -> None:
    summary_table, patterns = parse_grammar()
    OUT_JS.parent.mkdir(parents=True, exist_ok=True)

    payload = {"summaryTable5Forms": summary_table, "patterns": patterns}
    OUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    OUT_JS.write_text(
        "// Auto-generated from 'Dữ_liệu_25_mẫu_ngữ_pháp_N3.md'\n"
        f"export const GRAMMAR_SUMMARY_TABLE = {json.dumps(summary_table, ensure_ascii=False, indent=2)};\n"
        f"export const GRAMMAR_PATTERNS = {json.dumps(patterns, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"Generated {len(patterns)} grammar patterns -> {OUT_JS.name}, {OUT_JSON.name}")


if __name__ == "__main__":
    main()

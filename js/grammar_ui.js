import { GRAMMAR_PATTERNS, GRAMMAR_SUMMARY_TABLE } from "../data/grammar.js";
import { isTTSAvailable } from "./tts.js";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function findRelatedPatterns(note, selfId) {
  const related = [];
  const seen = new Set([selfId]);
  const gMatches = note.match(/G\d{2}/g) || [];
  for (const gid of gMatches) {
    if (!seen.has(gid)) {
      const found = GRAMMAR_PATTERNS.find((p) => p.id === gid);
      if (found) {
        seen.add(gid);
        related.push(found);
      }
    }
  }
  for (const p of GRAMMAR_PATTERNS) {
    if (seen.has(p.id)) continue;
    const base = p.pattern.split("（")[0].replace(/^〜/, "");
    if (base && note.includes(base)) {
      seen.add(p.id);
      related.push(p);
    }
  }
  return related.slice(0, 4);
}

function highlightPairForm(jp, pair) {
  const escapedJp = escapeHtml(jp);
  const parts = pair.split("→");
  if (parts.length === 2) {
    const target = parts[1].split("(")[0].trim();
    const escTarget = escapeHtml(target);
    if (escTarget && escapedJp.includes(escTarget)) {
      return escapedJp.replace(escTarget, `<span class="quiz-underline">${escTarget}</span>`);
    }
  }
  return escapedJp;
}

export function buildGrammarCardFrontHtml(p) {
  if (p.group === "A") {
    return `
      <div class="card flashcard-front" id="card-front">
        <span class="quiz-type-badge" style="margin-bottom:10px;">Nhóm ${p.group} · ${escapeHtml(p.groupName)}</span>
        <div class="word-main" style="font-size:38px;">${escapeHtml(p.pattern)}</div>
        <div style="font-size:18px;font-weight:700;color:var(--primary);margin-top:4px;">${escapeHtml(p.viName)}</div>
        <div style="margin-top:14px;padding:10px 14px;border-radius:12px;background:var(--surface-2);font-size:16px;">
          <strong>Thử chia:</strong> ${escapeHtml(p.tryConjugate.join(" ・ "))}
        </div>
        <p style="margin-top:20px;color:var(--text-muted);font-size:14px;">Chạm vào thẻ để xem cách chia & ví dụ</p>
      </div>
    `;
  }

  return `
    <div class="card flashcard-front" id="card-front">
      <span class="quiz-type-badge" style="margin-bottom:10px;">Nhóm ${p.group} · ${escapeHtml(p.groupName)}</span>
      <div class="word-main" style="font-size:34px;">${escapeHtml(p.pattern)}</div>
      <div style="font-size:18px;font-weight:700;color:var(--primary);margin-top:4px;">${escapeHtml(p.viName)}</div>
      <div class="example-box" style="margin-top:14px;width:100%;text-align:left;">
        <div class="example-jp" style="font-size:18px;">${escapeHtml(p.maskedFrontExample)}</div>
      </div>
      <p style="margin-top:18px;color:var(--text-muted);font-size:14px;">Chạm vào thẻ để xem cách nối & ví dụ</p>
    </div>
  `;
}

export function buildGrammarCardBackHtml(p) {
  const ttsOk = isTTSAvailable();
  const related = p.note ? findRelatedPatterns(p.note, p.id) : [];

  const formationHtml = `
    <div>
      <div class="section-label">${p.group === "A" ? "Cách chia (3 nhóm động từ)" : "Cách nối"}</div>
      <div class="grammar-formation-list">
        ${p.formation.map((f) => `<div class="grammar-formation-row">${escapeHtml(f)}</div>`).join("")}
      </div>
    </div>
  `;

  let examplesSectionHtml = "";
  if (p.group === "A" && p.verbGroupExamples) {
    const groupMeta = [
      ["Nhóm 1", "g1", "🔵 Nhóm 1", 2],
      ["Nhóm 2", "g2", "🟢 Nhóm 2", 1],
      ["Nhóm 3", "g3", "🟠 Nhóm 3 (する・来る)", 2],
    ];
    examplesSectionHtml = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div class="section-label" style="margin:0;">Ví dụ từng nhóm</div>
          <button type="button" class="icon-btn" id="btn-open-5forms" style="min-height:38px;font-size:14px;">Bảng 5 thể</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${groupMeta
            .map(([key, cls, title, maxItems]) => {
              const list = (p.verbGroupExamples[key] || []).slice(0, maxItems);
              if (list.length === 0) return "";
              return `
                <div class="vgroup-block ${cls}">
                  <div class="vgroup-badge">${title}</div>
                  ${list
                    .map(
                      (item) => `
                    <div class="vgroup-item">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                        <div class="vgroup-pair">${escapeHtml(item.pair)}</div>
                        ${
                          ttsOk
                            ? `<button type="button" class="audio-btn" style="min-height:34px;padding:0 10px;font-size:13px;" data-speak="${escapeHtml(item.jp)}">🔊</button>`
                            : ""
                        }
                      </div>
                      <div style="font-size:15px;font-weight:600;">${highlightPairForm(item.jp, item.pair)}</div>
                      <div style="font-size:14px;color:var(--text-muted);">${escapeHtml(item.vi)}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  } else {
    examplesSectionHtml = `
      <div>
        <div class="section-label">Ví dụ</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${p.examples
            .slice(0, 2)
            .map(
              (ex) => `
            <div class="example-box">
              <div class="example-jp">${escapeHtml(ex.jp)}</div>
              <div class="example-vi">${escapeHtml(ex.vi)}</div>
              ${
                ttsOk
                  ? `<div><button type="button" class="audio-btn" style="min-height:36px;font-size:13px;" data-speak="${escapeHtml(ex.jp)}">🔊 Nghe câu</button></div>`
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  const noteHtml = p.note
    ? `<div class="note-box">
        <strong>Lưu ý / dễ nhầm:</strong> ${escapeHtml(p.note)}
        ${
          related.length > 0
            ? `<div class="related-links">
                ${related
                  .map(
                    (r) =>
                      `<button type="button" class="similar-btn" data-open-grammar="${r.id}">${r.id}: ${escapeHtml(r.pattern)}</button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>`
    : "";

  const tipHtml = p.tip
    ? `<div class="tip-box"><strong>👁️👂 Mẹo nhận biết:</strong> ${escapeHtml(p.tip)}</div>`
    : "";

  const extraDetailsHtml =
    noteHtml || tipHtml
      ? `<details class="grammar-extra" onclick="event.stopPropagation()">
          <summary style="cursor:pointer;font-size:14px;font-weight:700;color:var(--primary);padding:6px 0;">
            Xem lưu ý & mẹo nhận biết
          </summary>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
            ${noteHtml}
            ${tipHtml}
          </div>
        </details>`
      : "";

  return `
    <div class="flashcard-back">
      <div class="back-header">
        <div>
          <span class="status-pill">${p.id} · Nhóm ${p.group}</span>
          <div class="back-word" style="font-size:28px;margin-top:4px;">${escapeHtml(p.pattern)}</div>
          ${p.reading ? `<div class="back-reading">${escapeHtml(p.reading)}</div>` : ""}
          <div style="font-size:17px;font-weight:800;color:var(--primary);margin-top:2px;">${escapeHtml(p.viName)}</div>
        </div>
      </div>

      ${formationHtml}
      ${examplesSectionHtml}
      ${extraDetailsHtml}
    </div>
  `;
}

export function build5FormsTableHtml() {
  return `
    <div style="overflow-x:auto;">
      <table class="table-5forms">
        <thead>
          <tr>
            ${GRAMMAR_SUMMARY_TABLE.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${GRAMMAR_SUMMARY_TABLE.rows
            .map(
              (row) => `
            <tr>
              ${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join("")}
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <div class="tip-box"><strong>Cách nhớ nhanh:</strong> ${escapeHtml(GRAMMAR_SUMMARY_TABLE.quickTip)}</div>
  `;
}

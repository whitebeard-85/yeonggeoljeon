"use strict";
// 배포 글을 화면 요소로 옮긴다. 글자는 모두 textContent로만 넣는다.
window.Notes = {
  el(tag, text) { const e = document.createElement(tag); if (text) e.textContent = text; return e; },
  day(s) {
    const m = /^(\d{4})-(\d\d)(?:-(\d\d))?$/.exec(s);
    if (m) return m[1] + "년 " + +m[2] + "월" + (m[3] ? " " + +m[3] + "일" : "");
    return new Date(s).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Seoul" });
  },
  // 배포 글에서 「바뀐 점」 부분만
  changes(body) {
    const m = /^## 바뀐 점[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(String(body || "").replace(/\r/g, ""));
    return m ? m[1] : "";
  },
  render(text) {
    const { el } = this, out = document.createDocumentFragment();
    const put = (e, line) => { line.replace(/`/g, "").split("**").forEach((t, i) => t && e.append(i % 2 ? el("b", t) : t)); return e; };
    let ul = null, li = null, table = null;
    for (const raw of text.split("\n")) {
      const line = raw.trim().replace(/「/g, "‘").replace(/」/g, "’").replace(/★ (?=[은는이가을를의에과와도])/g, "★");
      if (!line || /^(기존 세이브를|v[\d.]+ ~|영걸전 · 원소전 · 손견전 · 무제전, 네)/.test(line)) continue;
      if (line.startsWith("|")) {
        if (/^[|\s:-]+$/.test(line)) continue;
        const tr = el("tr"), first = !table;
        if (first) { ul = li = null; out.append(table = el("table")); }
        line.replace(/^\||\|$/g, "").split("|").forEach(c => tr.append(put(el(first ? "th" : "td"), c.trim())));
        table.append(tr); continue;
      }
      table = null;
      if (line.startsWith("### ")) { ul = li = null; out.append(put(el("h4"), line.slice(4))); }
      else if (line.startsWith("- ")) {
        const item = put(el("li"), line.slice(2));
        if (li && /^\s/.test(raw)) { if (!li.sub) li.append(li.sub = el("ul")); li.sub.append(item); }
        else { if (!ul) out.append(ul = el("ul")); ul.append(li = item); }
      }
      else if (li && /^\s/.test(raw)) put(li, " " + line);
      else { ul = li = null; out.append(put(el("p"), line)); }
    }
    return out;
  }
};

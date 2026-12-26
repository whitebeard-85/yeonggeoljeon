"use strict";
{
  const REPO = "whitebeard-85/yeonggeoljeon";
  const $$ = s => document.querySelectorAll(s);
  const el = Notes.el, day = Notes.day;
  const kindOf = a => /\.zip$/i.test(a.name) ? "windows" : /\.apk$/i.test(a.name) ? "android" : "";

  const show = list => {
    const top = list.find(r => ["windows", "android"].every(k => r.assets.some(a => kindOf(a) === k)));
    if (!top) return;
    $$("[data-ver]").forEach(e => e.textContent = "최신 판 " + top.tag_name + ", " + day(top.published_at));
    const hashes = document.querySelector("#hashes");
    hashes.replaceChildren();
    for (const a of top.assets) {
      const kind = kindOf(a);
      if (!kind) continue;
      const url = "https://github.com/" + REPO + "/releases/download/" + encodeURIComponent(top.tag_name) + "/" + encodeURIComponent(a.name);
      $$('[data-dl="' + kind + '"]').forEach(e => e.href = url);
      $$('[data-size="' + kind + '"]').forEach(e => e.textContent = Math.round(a.size / 1048576) + "MB");
      const sum = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
      if (sum) hashes.append(el("dt", a.name), el("dd", sum[1]));
    }
    document.querySelector("#notes").replaceChildren(...list.slice(0, 4).map(r => {
      const art = el("article"), h = el("h3", r.tag_name);
      h.append(el("span", day(r.published_at)));
      art.append(h, Notes.render(Notes.changes(r.body)));
      return art;
    }));
  };

  if (/Android/i.test(navigator.userAgent)) {
    $$(".btn").forEach(b => { b.classList.toggle("line", b.dataset.dl !== "android"); if (b.dataset.dl === "android") { b.textContent = "안드로이드판 내려받기"; b.parentNode.prepend(b); } });
  }
  show(window.FALLBACK_RELEASES);
  fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=10", { headers: { Accept: "application/vnd.github+json" } })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(l => { l = l.filter(r => !r.draft && !r.prerelease); if (l.length) show(l); })
    .catch(() => {});
}

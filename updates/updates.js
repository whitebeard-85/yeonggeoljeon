"use strict";
{
  const $ = s => document.querySelector(s), { el } = Notes;
  const list = $("#list"), months = $("#months"), q = $("#q"), count = $("#count");
  const plain = s => s.replace(/\s+/g, "").toLowerCase();
  const isOld = v => !v.startsWith("v");
  let arts = [], groups = [];

  const draw = all => {
    list.replaceChildren(); months.replaceChildren(); arts = []; groups = [];
    let key = "", box;
    for (const [ver, date, text] of all) {
      const ym = /^(\d{4})-(\d\d)/.exec(date), k = ym[0];
      if (k !== key) {
        key = k;
        const name = +ym[1] + "년 " + +ym[2] + "월";
        box = el("section"); box.id = "m" + k;
        const h = el("h2", name); h.append(el("small", isOld(ver) ? "영걸전 복각 유광판" : "삼국지 군웅록"));
        box.append(h); list.append(box);
        const a = el("a", name); a.href = "#m" + k; months.append(a);
        groups.push({ box, a });
      }
      const art = el("article"), head = el("h3", ver), body = el("div");
      art.id = ver; head.append(el("span", Notes.day(date)));
      body.append(Notes.render(text)); art.append(head, body); box.append(art);
      arts.push({ art, ver: plain(ver), items: [...body.children].flatMap(e => e.tagName === "UL" ? [...e.children] : [e]).map(e => [e, plain(e.textContent)]) });
    }
    filter();
  };

  const filter = () => {
    const word = plain(q.value);
    let n = 0;
    for (const { art, ver, items } of arts) {
      const whole = !word || ver === word || ver === "v" + word;
      let hit = whole;
      for (const [e, t] of items) { const ok = whole || (e.tagName !== "H4" && t.includes(word)); e.hidden = !ok; hit = hit || ok; }
      art.hidden = !hit; n += hit;
    }
    for (const { box, a } of groups) box.hidden = a.hidden = !box.querySelector("article:not([hidden])");
    count.textContent = !word ? "모두 " + n + "개 판" : n ? n + "개 판에서 찾았습니다." : "찾는 내용이 없습니다. 짧은 낱말로 다시 찾아보세요.";
  };

  draw(HISTORY);
  q.addEventListener("input", filter);
  const jump = () => { const e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) e.scrollIntoView(); };
  jump();
  fetch("https://api.github.com/repos/whitebeard-85/yeonggeoljeon/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" } })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(l => {
      const have = new Set(HISTORY.map(h => h[0]));
      const kst = s => new Date(Date.parse(s) + 324e5).toISOString().slice(0, 10);
      const more = l.filter(r => !r.draft && !r.prerelease && !have.has(r.tag_name)).map(r => [r.tag_name, kst(r.published_at), Notes.changes(r.body)]);
      if (more.length) { draw([...more, ...HISTORY]); jump(); }
    })
    .catch(() => {});
}

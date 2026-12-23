/* Run: node tests/unit3-coach.test.js   (needs Playwright with Chromium)
   Plays the Unit 3 Coach the way a student would. */
const { chromium } = require("playwright");
const path = require("path"), assert = require("assert");
const url = "file://" + path.resolve(__dirname, "../tools/unit3-coach.html");

/* Runs in the page: answers the current step correctly through the real controls. */
const solveStep = () => {
  const $ = q => document.querySelector(q), step = cur.step, w = () => cur.w;
  const tap = a => { const b = document.querySelector('[data-act="' + a + '"]'); if (!b) throw Error("no control " + a); b.click(); };
  const set = (k, v) => { const e = $('[data-f="' + k + '"]'); if (!e.disabled) { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } };
  const go = () => $("#fm").requestSubmit();
  if (step.kind === "choice") return $('[data-opt="' + step.opts.findIndex(o => o.ok) + '"]').click();
  if (step.kind === "num") {
    const est = [];
    cur.fields.forEach((x, i) => {
      if (x.type === "f") { set(i + "t", x.num); set(i + "b", x.den); }
      else if (x.ans != null) { set(i, fmt(x.ans)); est[i] = x.ans; }
      else { let v = 0.5; while (!x.ok(v, est)) { v += 0.5; if (v > 2000) throw Error("no estimate works"); } est[i] = v; set(i, v); }
    });
    return go();
  }
  if (step.pool) { /* find chips that add up */
    const p = step.pool; for (let m = 1; m < 1 << p.length; m++) { const c = p.filter((_, i) => m >> i & 1); if (step.check({ sel: c }) === true) { c.forEach(x => tap("c" + x)); return go(); } }
    throw Error("no chips work");
  }
  if (w().rem != null) {
    const id = cur.job.i; let k = 0;
    while (cur.job.i === id && !cur.job.over) {
      if (++k > 30) throw Error("sharing never ends");
      const g = document.querySelectorAll(".plate").length, a = [20, 10, 5, 2, 1].find(a => a * g <= w().rem);
      tap("a" + a); const e = $("[data-in]"); e.value = fmt(a * g / 100); e.dispatchEvent(new Event("input", { bubbles: true })); go();
    }
    return;
  }
  if (w().dir) { for (let k = 1; k <= 8; k++) for (let s = 0; s <= k; s++) if (step.check({ ...w(), k, s }) === true) { while (w().k < k) tap("k+"); while (w().s < s) tap("s+"); return go(); } }
  if (w().k != null) { while (step.check(w()) !== true) { if (w().k >= 12) throw Error("cannot cut"); tap("k+"); } return go(); }
  if (w().s != null) { while (step.check(w()) !== true) { if (w().s >= 12) throw Error("cannot build"); tap("s+"); } return go(); }
  const all = [...document.querySelectorAll(".model [data-act]")].map(b => b.dataset.act);
  const firsts = w().sel ? all.filter(a => a.endsWith("-0")) : all;
  for (const a of firsts) { if ($('[data-act="rest"]')) tap("rest"); if (step.check(w()) === true) break; tap(a); if (step.check(w()) === true) break; }
  go();
};

(async () => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  await page.route(/fonts\./, r => r.abort());
  await page.goto(url);
  const ids = await page.evaluate(() => PATHS.map(p => p.id));

  /* 1. Every path can be finished, many times, with the real controls. */
  for (const id of ids) for (let run = 0; run < 12; run++) {
    const r = await page.evaluate(({ id, src }) => {
      const solve = eval(src); S = { p: {} }; location.hash = ""; open(id); let n = 0;
      while (!rec(id).done) {
        if (++n > 60) return "stuck at " + cur.L + " step " + cur.job.i + ": " + cur.prob.text;
        const next = document.querySelector('[data-go="next"]');
        if (next) { next.click(); continue; }
        const was = cur.job.i, q = cur.step.q; solve();
        if (cur.job && !cur.job.over && cur.job.i === was) return "correct answer refused: " + cur.prob.text + " | " + q + " | " + (cur.job.said || {}).t;
      }
      const P = rec(id); return P.first === P.total ? "ok" : "a right answer was counted as a miss";
    }, { id, src: "(" + solveStep + ")" });
    assert.equal(r, "ok", id + ": " + r);
  }

  /* 2. Data checks over many seeds: one right choice, a hint and a look on every step, no broken text, no hint that states the answer. */
  const bad = await page.evaluate(() => {
    const out = new Set();
    for (const p of PATHS) for (const L of [...LEVELS, "mini"]) for (let sd = 0; sd < 400; sd++) {
      const pr = p.make(rng(sd * 7919), L), base = pr.ctx || {}, ctx = { ...base, k: 2, parts: base.parts || [1, 0.5], p: [1, 0.5], stack: [10, 1], sel: [], on: [] };
      for (const st of pr.steps) {
        const id = p.id + "/" + L + ": ", texts = [pr.text, st.q, st.hint, st.look];
        if (!st.hint || !st.look) out.add(id + "no help: " + st.q);
        if (st.kind === "choice") { if (st.opts.filter(o => o.ok).length !== 1) out.add(id + "choices: " + st.q); st.opts.forEach(o => { texts.push(o.t, o.say || ""); if (!o.ok && !o.say) out.add(id + "silent choice " + o.t); }); if (new Set(st.opts.map(o => o.t)).size < st.opts.length) out.add(id + "same choice twice"); }
        if (st.kind === "num") {
          const fs = typeof st.fields === "function" ? st.fields(ctx) : st.fields;
          fs.forEach(x => { x.miss = x.miss || []; x.miss.forEach(m => { if (x.ans == null || !same(m[0], x.ans)) texts.push(m[1]); });
            if (x.type === "f") [st.hint, st.look, ...x.miss.filter(m => !same(m[0], x.ans)).map(m => m[1])].forEach(t => { if (t.includes(F(x.num, x.den))) out.add(id + "gives answer: " + t); });
            if (x.type === "s" && new Set(x.opts).size < x.opts.length) out.add(id + "same menu item twice: " + x.opts); });
          const last = fs[fs.length - 1];
          if (last.type === "n" && last.ans > 12) [st.hint, st.look, ...last.miss.filter(m => !same(m[0], last.ans)).map(m => m[1])].forEach(t => { if ((t.match(/\d+(\.\d+)?/g) || []).some(v => same(+v, last.ans)) && !pr.text.includes(fmt(last.ans))) out.add(id + "gives answer: " + t); });
        }
        /* Grade 5 limit: a fraction is only divided when it is a unit fraction with a whole number. */
        [...texts, ...(st.done ? [st.done(ctx)] : [])].forEach(t => { for (const m of t.matchAll(/((?:\d+ )?\{[^}]+\}|\d+(?:\.\d+)?) ÷ ((?:\d+ )?\{[^}]+\}|\d+(?:\.\d+)?)/g)) {
          const [x, y] = [m[1], m[2]], fr = v => v.includes("{"), unit = v => /^\{1\/\d+\}$/.test(v), whole = v => /^\d+$/.test(v);
          if ((fr(x) || fr(y)) && !(unit(x) && whole(y) || whole(x) && unit(y))) out.add(id + "division past Grade 5: " + m[0]); } });
        texts.forEach(t => { if (/undefined|NaN|\[object|\d\.\d{5}/.test(t)) out.add(id + "broken text: " + t); });
      }
    }
    return [...out].slice(0, 25);
  });
  assert.deepEqual(bad, []);

  /* 3. The help ladder: question, model, smaller problem, back, then save for the teacher. */
  for (const id of ids) {
    const r = await page.evaluate(({ id, src }) => {
      const solve = eval(src), click = g => document.querySelector('[data-go="' + g + '"]').click();
      S = { p: {} }; open(id); const text = cur.prob.text;
      click("stuck"); if (cur.job.said.who !== "Think about it") return "first help";
      click("stuck"); if (!document.querySelector(".model.glow")) return "model look";
      click("stuck"); click("mini"); if (cur.L !== "mini" || cur.prob.text === text) return "smaller problem";
      while (cur.step) solve(); click("next"); if (cur.prob.text !== text || cur.job.i !== 0) return "return";
      click("stuck"); click("stuck"); click("stuck"); click("save");
      if (rec(id).saved.length !== 1) return "saved"; return "ok";
    }, { id, src: "(" + solveStep + ")" });
    assert.equal(r, "ok", id + " ladder: " + r);
  }

  /* 4. Prove it: two misses means practice, then a new problem. Hints stay off. */
  const pv = await page.evaluate(src => {
    const solve = eval(src); S = { p: {} }; rec("mul").ph = 4; open("mul");
    if (document.querySelector('[data-go="stuck"]') || document.querySelector(".model")) return "help showing";
    const wrong = () => { const e = document.querySelector('[data-f="0"]'); e.value = "999"; e.dispatchEvent(new Event("input", { bubbles: true })); document.querySelector("#fm").requestSubmit(); };
    wrong(); if (!cur.step) return "one try only"; wrong(); if (!cur.job.fail) return "no fail";
    document.querySelector('[data-go="next"]').click(); if (cur.L !== "s1") return "no practice"; while (cur.step) solve();
    document.querySelector('[data-go="next"]').click(); return cur.L === "prove" && cur.job.i === 0 ? "ok" : "no new prove";
  }, "(" + solveStep + ")");
  assert.equal(pv, "ok");

  /* 5. Equal answers count; blanks and nonsense do not count as misses. */
  const eq = await page.evaluate(() => {
    S = { p: {} }; rec("fair").ph = 3; open("fair"); const x = cur.fields[0], w = Math.floor(x.num / x.den);
    const set = (k, v) => { const e = document.querySelector('[data-f="' + k + '"]'); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, go = () => document.querySelector("#fm").requestSubmit();
    go(); if (cur.job.miss) return "blank"; set("0t", "abc"); set("0b", "0"); go(); if (cur.job.miss) return "nonsense";
    set("0w", " " + w); set("0t", (x.num - w * x.den) * 2); set("0b", x.den * 2); go(); return cur.job.over ? "ok" : "mixed refused";
  });
  assert.equal(eq, "ok");

  /* 6. A reload returns to the same problem and step. */
  await page.evaluate(() => { S = { p: {} }; save(); location.hash = "mul"; }); await page.waitForSelector("#fm");
  await page.evaluate("(" + solveStep + ")()");
  const before = await page.textContent("h1.prob"); await page.reload(); await page.waitForSelector("h1.prob");
  assert.equal(await page.textContent("h1.prob"), before); assert.equal(await page.evaluate(() => cur.job.i), 1);

  /* 7. Nothing runs off the side, at any step, on common screens. */
  for (const [width, height] of [[1366, 768], [768, 1024], [360, 740]]) {
    await page.setViewportSize({ width, height });
    const o = await page.evaluate(src => {
      const solve = eval(src), out = [], wide = t => { if (document.documentElement.scrollWidth > innerWidth) out.push(t); };
      home(); wide("home"); summary(); wide("summary");
      for (const p of PATHS) { S = { p: {} }; open(p.id); let n = 0; while (!rec(p.id).done && n++ < 60) { wide(p.id + " " + cur.L + " " + (cur.step ? cur.step.q : "end")); const x = document.querySelector('[data-go="next"]'); x ? x.click() : solve(); } }
      return out;
    }, "(" + solveStep + ")");
    assert.deepEqual(o, [], "too wide at " + width);
  }
  assert.deepEqual(errs, []);
  await b.close(); console.log("All Unit 3 Coach checks pass.");
})().catch(e => { console.error(e.message); process.exit(1); });

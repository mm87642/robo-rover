// =====================================================================
//  Robo Rover tutorial - APP (renders the pages from data.js)
// =====================================================================
const view = document.getElementById("view");
const KEY = "roborover-done";
const STEP_NAMES = ["Get the parts", "Wire it up", "Upload the code", "Test it", "Level up"];
const ORDER = PROJECTS.map(p => p.id);

let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { /* private window: start fresh */ }
function saveDone() { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) { /* not saved, still works */ } }

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ICON = {
  check: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  next: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  warn: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M12 3l10 18H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4M12 17.5v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M5 19c1-3 2-4 4-5M14 4c4 0 6 2 6 6l-7 7-6-6 7-7zM9 15l-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="9" r="1.6" fill="currentColor"/></svg>`
};
const diffDots = n => `<span class="diff" role="img" aria-label="Difficulty ${n} of 4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
const nextUp = () => ORDER.find(id => !done.has(id)) || ORDER[ORDER.length - 1];
const proj = id => PROJECTS.find(p => p.id === id);

// ------------------------------------------------------------- HOME
function renderHome() {
  const n = nextUp(), np = proj(n), started = done.size > 0;
  let h = `<section class="hero band"><div class="wrap hero-in">
    <div class="hero-copy">
      <p class="eyebrow">Robo Rover workshop</p>
      <h1>Build a robot that drives, grabs and sees.</h1>
      <p class="lede">${PROJECTS.filter(p => !["start", "you"].includes(p.level)).length} small projects. Each one teaches you one part. By the end, they all come together in a tracked rover you control from your phone.</p>
      <a class="btn primary big" href="#p-${n}">${started ? "Continue" : "Start here"}: ${esc(np.title)} ${ICON.next}</a>
    </div>${HERO_ART}</div></section>
  <div class="wrap">
  <section class="how" aria-labelledby="how-h"><h2 id="how-h" class="sr">How it works</h2>
    <div class="how-item"><b>1</b><p><strong>Open the next project.</strong> The glowing one on the map below.</p></div>
    <div class="how-item"><b>2</b><p><strong>Follow its five steps:</strong> parts, wiring, code, test, level up.</p></div>
    <div class="how-item"><b>3</b><p><strong>Tick it off.</strong> Your progress is saved in this browser.</p></div>
  </section>`;
  for (const lv of LEVELS) {
    const ps = PROJECTS.filter(p => p.level === lv.id);
    h += `<section class="level" aria-labelledby="lv-${lv.id}"><div class="level-head"><h2 id="lv-${lv.id}">${esc(lv.name)}</h2><p>${esc(lv.blurb)}</p></div><ol class="stations">`;
    for (const p of ps) {
      const st = done.has(p.id) ? "done" : p.id === n ? "next" : "";
      h += `<li><a class="station ${st}" href="#p-${p.id}">
        <span class="st-num">${done.has(p.id) ? ICON.check : esc(p.num)}</span>
        <span class="st-body"><span class="st-title">${esc(p.title)}</span><span class="st-goal">${esc(p.goal)}</span></span>
        <span class="st-meta">${st === "next" ? `<span class="chip next-chip">Next up</span>` : st === "done" ? `<span class="chip done-chip">Done</span>` : ""}<span class="time">${ICON.clock}${esc(p.time)}</span>${diffDots(p.diff)}</span></a></li>`;
    }
    h += `</ol></section>`;
  }
  view.innerHTML = h + `</div>`;
}

// ------------------------------------------------------------- PARTS
function partCard(id, open = false) {
  const p = PARTS[id];
  const used = PROJECTS.filter(x => (x.parts || []).includes(id));
  return `<details class="part" id="part-${id}" ${open ? "open" : ""}>
    <summary>${art(id)}<span class="part-txt"><span class="nick">${esc(p.nick)}</span><span class="pname">${esc(p.name)}</span><span class="what">${esc(p.what)}</span><span class="more">Tell me more</span></span></summary>
    <div class="part-body">
      <h4>Why the rover needs it</h4><p>${esc(p.why)}</p>
      <h4>How it works</h4><p>${esc(p.how)}</p>
      <p class="callout warn">${ICON.warn}<span><strong>Careful:</strong> ${esc(p.careful)}</span></p>
      <p class="callout tip">${ICON.rocket}<span><strong>Pro tip for later:</strong> ${esc(p.protip)}</span></p>
      ${used.length ? `<p class="used">Used in: ${used.map(x => `<a class="chip" href="#p-${x.id}">${esc(x.num)} ${esc(x.title)}</a>`).join(" ")}</p>` : ""}
    </div></details>`;
}
function renderParts(openId) {
  view.innerHTML = `<div class="wrap page">
    <h1>Meet the parts</h1>
    <p class="lede">Say hello to everything in your kit. Tap a part and I'll tell you what it does, why the rover needs it and how it works.</p>
    <div class="parts-grid">${Object.keys(PARTS).map(id => partCard(id, id === openId)).join("")}</div>
    <h2 class="mt">Words to know</h2>
    <dl class="glossary">${Object.entries(WORDS).map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl></div>`;
  if (openId) { const el = document.getElementById("part-" + openId); if (el) el.scrollIntoView({ block: "start" }); }
}

// ------------------------------------------------------------- SHOP
function shopTable(items) {
  return `<div class="tbl"><table><thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Price</th><th>Why</th></tr></thead><tbody>${items.map(r => `<tr><td>${esc(r[0])}</td><td class="num">${esc(r[1])}</td><td class="num">${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>`;
}
function renderShop() {
  const rows = (list, withWhy) => list.map(r => `<tr><td>${esc(r[0])}</td><td class="num">${esc(r[1])}</td><td class="num">${esc(r[2])}</td>${withWhy ? `<td>${esc(r[3])}</td>` : ""}</tr>`).join("");
  view.innerHTML = `<div class="wrap page">
    <h1>Shopping list</h1>
    <p class="lede">Everything the projects use, plus spares that save a lot of waiting when something breaks. Prices come from robu.in snapshots, so check them on the live site.</p>
    <h2>The two big kits</h2>
    <div class="tbl"><table><thead><tr><th>Kit</th><th>From</th><th>Price</th><th>What's inside</th></tr></thead><tbody>${SHOP.kits.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td class="num">${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>
    <h2>From robu.in</h2>
    <div class="tbl"><table><thead><tr><th>Part</th><th class="num">Qty</th><th class="num">Price</th></tr></thead><tbody>${rows(SHOP.robu)}${rows(SHOP.cells)}</tbody></table></div>
    <h2>Recommended spares (robu.in)</h2>
    <p>Beginners break things. That's normal! These spares mean a broken part costs you five minutes, not five days of waiting for a delivery.</p>
    <div class="tbl"><table><thead><tr><th>Spare</th><th class="num">Qty</th><th class="num">Price</th><th>Why</th></tr></thead><tbody>${rows(SHOP.spares, true)}</tbody></table></div>
    <p class="callout tip">${ICON.bulb}<span><strong>Tip:</strong> the spares come to about ₹1,300–1,600 in total. If you buy only one, buy the multimeter.</span></p>
    ${PROJECTS.filter(p => p.shop).map(p => `<h2>${esc(LEVELS.find(l => l.id === p.level).name)}</h2>
      <p>Only needed for <a href="#p-${p.id}">project ${esc(p.num)}: ${esc(p.title)}</a>. ${esc(p.shop.note)}</p>${shopTable(p.shop.items)}`).join("")}</div>`;
}

// ------------------------------------------------------------- WIRING DIAGRAM
const COLOR_NAME = { red: "Red", black: "Black", yellow: "Yellow", green: "Green", blue: "Blue", orange: "Orange", purple: "Purple", white: "White", brown: "Brown" };
let wireN = 0;
function wiringGroup(g) {
  const target = g.target || "UNO R4 WiFi";
  return `<figure class="wgroup">
    <figcaption><span class="wg-art">${art(g.part, "art sm")}</span><span><strong>${esc(g.label)}</strong><span class="wg-sub">${esc(PARTS[g.part].name)} → ${esc(target)}</span></span></figcaption>
    <div class="wrows" role="list">
      <div class="wrow whead" aria-hidden="true"><span>${esc(g.label.replace(/ \(.*\)/, ""))} pin</span><span></span><span>${esc(target)} pin</span></div>
      ${g.conns.map(([a, b, c]) => { const id = "w" + (++wireN); return `<label class="wrow" role="listitem" for="${id}">
        <span class="pin">${esc(a)}</span>
        <span class="wire-bar w-${c}" title="${COLOR_NAME[c]} wire"><span class="wire-name">${COLOR_NAME[c]}</span></span>
        <span class="pin">${esc(b)}</span>
        <input type="checkbox" id="${id}" aria-label="Connected ${esc(a)} to ${esc(b)} with the ${COLOR_NAME[c].toLowerCase()} wire"></label>`; }).join("")}
    </div><p class="small">Tick each wire as you connect it.</p></figure>`;
}

// ------------------------------------------------------------- CODE
function highlight(code) {
  return code.split("\n").map(line => {
    let q = false, cut = -1;
    for (let i = 0; i < line.length - 1; i++) {
      if (line[i] === '"' && line[i - 1] !== "\\") q = !q;
      if (!q && line[i] === "/" && line[i + 1] === "/") { cut = i; break; }
    }
    const body = cut >= 0 ? line.slice(0, cut) : line, com = cut >= 0 ? line.slice(cut) : "";
    const b = esc(body).replace(/("(?:[^"\\]|\\.)*")|(#include|#define)|\b(void|int|long|bool|char|const|unsigned|byte|if|else|while|for|return|switch|case|break|default|true|false|String)\b/g,
      (m, s, d, k) => s ? `<span class="t-s">${s}</span>` : d ? `<span class="t-d">${d}</span>` : `<span class="t-k">${k}</span>`);
    return b + (com ? `<span class="t-c">${esc(com)}</span>` : "");
  });
}
function copyCode(btn) {
  const key = btn.dataset.key, text = CODE[key] || "";
  const ok = () => { btn.textContent = "Copied!"; setTimeout(() => (btn.textContent = "Copy code"), 2000); };
  const fallback = () => {
    const pre = document.getElementById("code-" + btn.dataset.i), r = document.createRange();
    r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    btn.textContent = "Selected: press Ctrl+C (Cmd+C)";
  };
  try { navigator.clipboard.writeText(text).then(ok, fallback); } catch (e) { fallback(); }
}

// ------------------------------------------------------------- PROJECT
let step = 0;
function stepsFor(p) {
  const std = { parts: [STEP_NAMES[0], () => stepParts(p)], wire: [STEP_NAMES[1], () => stepWire(p)], code: [STEP_NAMES[2], () => stepCode(p)], test: [STEP_NAMES[3], () => stepTest(p)], levelup: [STEP_NAMES[4], () => stepLevelUp(p)] };
  if (p.steps) return p.steps.map(s => s.std ? { title: std[s.std][0], html: std[s.std][1] } : { title: s.title, html: () => s.html });
  return [
    { title: STEP_NAMES[0], html: () => stepParts(p) },
    { title: STEP_NAMES[1], html: () => stepWire(p) },
    { title: STEP_NAMES[2], html: () => stepCode(p) },
    { title: STEP_NAMES[3], html: () => stepTest(p) },
    { title: STEP_NAMES[4], html: () => stepLevelUp(p) }
  ];
}
function stepParts(p) {
  const shop = p.shop ? `<h3>Shopping list for this project</h3><p class="small">${esc(p.shop.note)}</p>${shopTable(p.shop.items)}` : "";
  if (!p.parts.length) return `<p>No new parts for this one.</p>`;
  if (shop) return `${shop}<h3>Meet the new parts</h3><div class="parts-grid">${p.parts.map(id => partCard(id)).join("")}</div>`;
  return `<p>Find these in your kit and lay them out. Not sure what one of them is for? Tap it and I'll tell you.</p>
    <div class="parts-grid">${p.parts.map(id => partCard(id)).join("")}</div>`;
}
function stepWire(p) {
  let h = `<p class="callout warn">${ICON.warn}<span><strong>Power off first!</strong> Pull out the USB cable and switch the battery off before you touch a wire.</span></p>`;
  if (!p.wiring || !p.wiring.length) return h + `<p class="big-note">${esc(p.noWiring || "No wiring for this one.")}</p>`;
  if (p.wireNote) h += `<p class="callout tip">${ICON.bulb}<span>${esc(p.wireNote)}</span></p>`;
  h += p.wiring.map(wiringGroup).join("");
  return h + `<p class="small">The colours are only a suggestion, to help you tell the wires apart. Do keep red for 5V and black for GND, though. Everyone does, and it saves mistakes.</p>`;
}
function stepCode(p) {
  const code = (CODE[p.folder] || "").replace(/\n+$/, "");
  const path = p.folder.replace("projects/", "").split("/").join(" → ");
  return `<ol class="steps-list">
      <li>In the Arduino IDE, open <strong>File → Sketchbook → projects → ${esc(path)}</strong>.</li>
      <li>Plug in the board, then click <strong>Upload</strong> (the round arrow button at the top left).</li>
      <li>Wait for <em>"Done uploading"</em>. Then open <strong>Tools → Serial Monitor</strong>. In its bottom-right corner, choose <strong>115200 baud</strong> from the list.</li></ol>
    <p class="small">Words with a dotted underline explain themselves. Tap one to try.</p>
    ${p.change && p.change.length ? `<h3>Make it yours</h3><ul class="change">${p.change.map(([k, v]) => `<li><code>${esc(k)}</code> ${esc(v)}</li>`).join("")}</ul>` : ""}
    <h3>The story of this code</h3><ul>${(p.explain || []).map(e => `<li>${esc(e)}</li>`).join("")}</ul>
    <div class="code-head"><span>${esc(p.folder.split("/").pop())}.ino</span><button class="btn small" type="button" data-key="${esc(p.folder)}" data-i="${esc(p.id)}" data-copy>Copy code</button></div>
    <pre class="code lines" id="code-${esc(p.id)}" data-key="${esc(p.folder)}" tabindex="0" aria-label="The code. Tap a line, or use the up and down arrow keys, to see what each line means."><code>${highlight(code).map((l, i) => `<span class="ln" data-n="${i}">${l || " "}</span>`).join("")}</code></pre>
    <div class="explain" id="ex-${esc(p.id)}" aria-live="polite"><p class="ex-empty">${ICON.bulb}<span><strong>What does a line mean?</strong> Tap any line of the code. To explain a whole block, drag across several lines.</span></p></div>`;
}
function stepTest(p) {
  return `<div class="done-when">${ICON.check}<div><span class="eyebrow">You're done when</span><p>${esc(p.doneWhen)}</p></div></div>
    ${p.expect ? `<h3>The Serial Monitor should show something like</h3><pre class="code out">${esc(p.expect)}</pre>` : ""}
    ${p.tips && p.tips.length ? `<h3>Not working? Don't worry, that's normal</h3><dl class="tips">${p.tips.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>` : ""}
    <p class="small">Still stuck? Here's a trick real programmers use: explain the problem out loud to someone, even to a rubber duck. Halfway through, you often spot the bug yourself.</p>`;
}
function stepLevelUp(p) {
  return `<p>It works! Now make it yours. Following steps is good, but the real learning starts when you change things. Pick at least one:</p>
    <ul class="challenges">${(p.challenge || []).map(c => `<li>${ICON.rocket}<span>${esc(c)}</span></li>`).join("")}</ul>
    ${p.protip ? `<p class="callout tip">${ICON.bulb}<span><strong>Pro tip:</strong> ${esc(p.protip)}</span></p>` : ""}`;
}
function renderProject(id) {
  const p = proj(id);
  if (!p) return renderHome();
  const steps = stepsFor(p), idx = ORDER.indexOf(id), nextId = ORDER[idx + 1];
  step = Math.min(step, steps.length - 1);
  const last = step === steps.length - 1, lv = LEVELS.find(l => l.id === p.level);
  view.innerHTML = `<div class="wrap page">
    <a class="crumb" href="#home">${ICON.back} All projects</a>
    <header class="p-head">
      <p class="eyebrow">${esc(lv.name)} · Project ${esc(p.num)}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lede">${esc(p.goal)}</p>
      <p class="p-meta"><span class="time">${ICON.clock}${esc(p.time)}</span>${diffDots(p.diff)}${done.has(id) ? `<span class="chip done-chip">${ICON.check}Done</span>` : ""}</p>
    </header>
    <aside class="big-idea"><span class="eyebrow">Big idea</span><p>${esc(p.bigIdea)}</p>
      ${p.words && p.words.length ? `<dl class="words">${p.words.map(w => `<div><dt>${esc(w)}</dt><dd>${esc(WORDS[w] || "")}</dd></div>`).join("")}</dl>` : ""}</aside>
    <nav class="stepper" aria-label="Steps">${steps.map((s, i) => `<button type="button" class="${i === step ? "cur" : i < step ? "past" : ""}" ${i === step ? 'aria-current="step"' : ""} data-step="${i}"><b>${i + 1}</b><span>${esc(s.title)}</span></button>`).join("")}</nav>
    <section class="step" aria-live="polite"><h2>Step ${step + 1} · ${esc(steps[step].title)}</h2>${steps[step].html()}</section>
    <div class="pager">
      ${step > 0 ? `<button type="button" class="btn" data-go="${step - 1}">${ICON.back} Back</button>` : "<span></span>"}
      ${last ? `<button type="button" class="btn primary" id="finish">${ICON.check} ${done.has(id) ? "Done! Go to the next project" : "I did it! Mark as done"}</button>`
             : `<button type="button" class="btn primary" data-go="${step + 1}">Next: ${esc(steps[step + 1].title)} ${ICON.next}</button>`}
    </div></div>`;
  view.querySelectorAll("[data-step],[data-go]").forEach(b => b.addEventListener("click", () => {
    step = +(b.dataset.step ?? b.dataset.go); renderProject(id);
    document.querySelector(".stepper").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  closePop(); linkTerms(view.querySelector(".step"));
  const fin = document.getElementById("finish");
  if (fin) fin.addEventListener("click", () => {
    done.add(id); saveDone(); updatePill();
    location.hash = nextId ? "p-" + nextId : "home";
  });
}

// ------------------------------------------------------------- ROUTER
function updatePill() {
  document.getElementById("pill").textContent = `${done.size} of ${PROJECTS.length} done`;
}
function route() {
  const h = location.hash.slice(1) || "home";
  step = 0;
  if (h === "parts") renderParts();
  else if (h.startsWith("part-")) renderParts(h.slice(5));
  else if (h === "shop") renderShop();
  else if (h.startsWith("p-")) renderProject(h.slice(2));
  else renderHome();
  const section = h.startsWith("part") ? "parts" : h === "shop" ? "shop" : "home";
  document.querySelectorAll("[data-nav]").forEach(a => a.setAttribute("aria-current", a.dataset.nav === section ? "page" : "false"));
  updatePill();
  if (!h.startsWith("part-")) window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
view.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copyCode(b); });

// ------------------------------------------------------------- LINE-BY-LINE CODE EXPLAINER
const EXPL = {}, QUIZZES = {};
const askedKinds = new Set();          // each kind of question is asked once per visit
const CHEERS = ["Yes! You got it.", "Spot on!", "Exactly right.", "Correct! Nice thinking."];
const NUDGES = ["Not quite, but good try.", "Close! Here's the real story.", "Good guess. It's actually this:"];
view.addEventListener("click", e => {
  const panel = e.target.closest(".explain"); if (!panel) return;
  const pre = panel.previousElementSibling, key = pre.dataset.key, i = +panel.dataset.line;
  if (e.target.closest("[data-hint]")) { panel.querySelector(".q-hint").hidden = false; e.target.closest("[data-hint]").remove(); return; }
  const opt = e.target.closest(".opt"), tell = e.target.closest("[data-tell]");
  if (!opt && !tell) return;
  const quiz = QUIZZES[key][i], picked = opt ? +opt.dataset.opt : -1, right = picked === quiz.answer;
  askedKinds.add(quiz.kind);
  panel.querySelectorAll(".opt").forEach((b, n) => {
    b.disabled = true;
    if (n === quiz.answer) { b.classList.add("right"); b.insertAdjacentHTML("afterbegin", ICON.check); }
    else if (n === picked) b.classList.add("wrong");
  });
  panel.querySelector(".q-links").remove();
  const word = tell ? "Here you go:" : right ? CHEERS[i % CHEERS.length] : NUDGES[i % NUDGES.length];
  panel.querySelector(".q-result").innerHTML = `<p><strong>${word}</strong> ${esc(EXPL[key][i])}</p>`;
});
function showLines(pre, idx) {
  const key = pre.dataset.key, src = (CODE[key] || "").split("\n");
  const ex = EXPL[key] || (EXPL[key] = explainFile(CODE[key] || ""));
  pre.querySelectorAll(".ln.sel").forEach(l => l.classList.remove("sel"));
  idx.forEach(i => pre.querySelector(`.ln[data-n="${i}"]`)?.classList.add("sel"));
  const shown = idx.length > 1 ? idx.filter(i => src[i].trim()) : idx;
  const panel = pre.nextElementSibling;
  // One line tapped, and we have a "guess first" question nobody has answered yet? Ask it.
  const quiz = idx.length === 1 ? (QUIZZES[key] || (QUIZZES[key] = quizFile(CODE[key] || "")))[idx[0]] : null;
  if (quiz && !askedKinds.has(quiz.kind)) {
    const i = idx[0];
    panel.innerHTML = `<h4>Guess first!</h4><code class="q-line">${esc(src[i].trim())}</code>
      <p class="q-text">${esc(quiz.q)}</p>
      <div class="opts" role="group" aria-label="Choose an answer">${quiz.options.map((o, n) => `<button type="button" class="btn opt" data-opt="${n}">${esc(o)}</button>`).join("")}</div>
      <p class="q-hint" hidden>${ICON.bulb}<span><strong>Hint:</strong> ${esc(quiz.hint)}</span></p>
      <p class="q-links"><button type="button" class="linkish" data-hint>Give me a hint</button><button type="button" class="linkish" data-tell>Just tell me</button></p>
      <div class="q-result" aria-live="polite"></div>`;
    panel.dataset.line = i; panel.scrollTop = 0;
    return;
  }
  panel.innerHTML = `<h4>${shown.length > 1 ? `What these ${shown.length} lines mean` : "What this line means"}</h4>
    <ol class="ex-list">${shown.map(i => `<li><span class="lnno">Line ${i + 1}</span>${src[i].trim() ? `<code>${esc(src[i].trim())}</code>` : ""}<span>${esc(ex[i])}</span></li>`).join("")}</ol>`;
  panel.scrollTop = 0;
}
function selectedLines(pre) {
  const sel = getSelection();
  if (!sel || sel.isCollapsed || !sel.anchorNode || !pre.contains(sel.anchorNode)) return [];
  return [...pre.querySelectorAll(".ln")].filter(l => sel.containsNode(l, true)).map(l => +l.dataset.n);
}
view.addEventListener("click", e => {
  const pre = e.target.closest("pre.lines"); if (!pre) return;
  const many = selectedLines(pre), ln = e.target.closest(".ln");
  if (many.length > 1) showLines(pre, many); else if (ln) showLines(pre, [+ln.dataset.n]);
});
let selTimer;
document.addEventListener("selectionchange", () => {      // touch screens: long-press and drag
  clearTimeout(selTimer);
  selTimer = setTimeout(() => { const pre = document.querySelector("pre.lines"); if (pre) { const many = selectedLines(pre); if (many.length > 1) showLines(pre, many); } }, 350);
});
view.addEventListener("keydown", e => {
  const pre = e.target.closest?.("pre.lines"); if (!pre || !["ArrowDown", "ArrowUp"].includes(e.key)) return;
  e.preventDefault();
  const cur = pre.querySelector(".ln.sel"), last = pre.querySelectorAll(".ln").length - 1;
  const n = Math.max(0, Math.min(last, (cur ? +cur.dataset.n : -1) + (e.key === "ArrowDown" ? 1 : cur ? -1 : 1)));
  showLines(pre, [n]);
  pre.querySelector(`.ln[data-n="${n}"]`).scrollIntoView({ block: "nearest" });
});

// ------------------------------------------------------------- TAP-A-WORD EXPLANATIONS
const TERM_RULES = [
  [/\b115200 baud\b|\bbaud\b/i, "Baud"], [/\bSerial Monitor\b/, "Serial Monitor"], [/\bSketchbook\b/, "Sketchbook"],
  [/\bUpload\b/, "Upload"], [/\blibrar(?:y|ies)\b/i, "Library"], [/\bsketch\b/i, "Sketch"], [/\bport\b/i, "Port"],
  [/\bGND\b/, "5V / GND"], [/\bI2C\b/, "I2C"], [/\bPWM\b/, "PWM"], [/\bHEX\b/, "HEX"], [/\bSPI\b/, "SPI"],
  [/\bvoltage divider\b/i, "Voltage divider"], [/\bjumper caps?\b/i, "Jumper cap"], [/\bIP address\b/i, "IP address"],
  [/\bH-bridge\b/i, "H-bridge"], [/\bfailsafe\b/i, null]
].filter(r => r[1]);
function linkTerms(root) {
  if (!root) return;
  const SKIP = "pre,code,button,a,summary,label,h1,h2,h3,h4,dt,.explain";
  for (const [re, key] of TERM_RULES) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      if (n.parentElement.closest(SKIP)) continue;
      const m = re.exec(n.nodeValue); if (!m) continue;
      const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const b = document.createElement("button"); b.type = "button"; b.className = "term"; b.dataset.term = key; b.setAttribute("aria-expanded", "false");
      r.surroundContents(b); break;
    }
  }
}
const pop = document.createElement("div"); pop.id = "pop"; pop.hidden = true; pop.setAttribute("role", "status"); document.body.appendChild(pop);
let popFor = null;
function closePop() { if (popFor) popFor.setAttribute("aria-expanded", "false"); popFor = null; pop.hidden = true; }
function openPop(t) {
  closePop(); popFor = t; t.setAttribute("aria-expanded", "true");
  pop.innerHTML = `<strong>${esc(t.dataset.term)}</strong><span>${esc(WORDS[t.dataset.term] || "")}</span><a href="#parts">See all the words</a>`;
  pop.hidden = false;
  const r = t.getBoundingClientRect(), w = pop.offsetWidth;
  pop.style.top = (scrollY + r.bottom + 8) + "px";
  pop.style.left = Math.max(12, Math.min(scrollX + r.left, scrollX + document.documentElement.clientWidth - w - 12)) + "px";
}
document.addEventListener("click", e => {
  const t = e.target.closest(".term");
  if (t) { if (popFor === t) closePop(); else openPop(t); }
  else if (!e.target.closest("#pop") || e.target.closest("#pop a")) closePop();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && popFor) { const t = popFor; closePop(); t.focus(); } });
route();
// Opening the file with ?step=2 jumps to that step (handy for screenshots).
try { const s = new URLSearchParams(location.search).get("step"); if (s && location.hash.startsWith("#p-")) { step = +s; renderProject(location.hash.slice(3)); } } catch (e) { /* ignore */ }

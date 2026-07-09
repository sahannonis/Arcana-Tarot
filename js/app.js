/* ═══════════════════════════════════════════════════════════════
   ARCANA — app flow: ask → shuffle → pick → spread
   ═══════════════════════════════════════════════════════════════ */

import { DECK, POSITIONS, FOCUS_AREAS } from "./deck.js";
import { generateReading } from "./reading.js";

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── state ──────────────────────────────────────────────────── */
const state = {
  question: "",
  focus: "General",
  fan: [],
  picked: [],
};

/* entropy stirred by the user's own touch timing */
let entropy = Date.now() % 2147483647 || 7;
const stir = () => { entropy = (entropy * 31 + Math.floor(performance.now())) % 2147483647 || 7; };
const rand = () => { entropy = (entropy * 48271) % 2147483647; return entropy / 2147483647; };

/* ── stage switching ────────────────────────────────────────── */
function show(panelId) {
  document.querySelectorAll(".panel").forEach((p) => p.classList.add("hidden"));
  const panel = $(panelId);
  panel.classList.remove("hidden");
  panel.classList.remove("rise");
  void panel.offsetWidth; // restart animation
  panel.classList.add("rise");
}

/* ── card face builders ─────────────────────────────────────── */
function cardBackHTML() {
  return `
  <svg viewBox="0 0 100 160" class="back-svg" aria-hidden="true">
    <rect x="4" y="4" width="92" height="152" rx="7" fill="none" stroke="var(--gold)" stroke-width="1.4"/>
    <rect x="9" y="9" width="82" height="142" rx="5" fill="none" stroke="var(--gold-dim)" stroke-width="0.8"/>
    <circle cx="50" cy="80" r="24" fill="none" stroke="var(--gold)" stroke-width="1.2"/>
    <circle cx="50" cy="80" r="17" fill="none" stroke="var(--gold-dim)" stroke-width="0.8"/>
    <path d="M58 66 A17 17 0 1 0 58 94 A13.5 13.5 0 1 1 58 66 Z" fill="var(--gold)" opacity="0.9"/>
    <circle cx="63" cy="74" r="1.6" fill="var(--gold)"/>
    <circle cx="66" cy="84" r="1.1" fill="var(--gold)"/>
    <path d="M14 40 Q50 30 86 40" fill="none" stroke="var(--gold-dim)" stroke-width="0.7"/>
    <path d="M14 120 Q50 130 86 120" fill="none" stroke="var(--gold-dim)" stroke-width="0.7"/>
  </svg>`;
}

function cardFrontHTML(sel) {
  const { card, reversed } = sel;
  if (card.image) {
    return `
      <img src="${card.image}" alt="${card.name}" loading="lazy" />
      <span class="cname on-image">${card.name}</span>
      ${reversed ? '<span class="revtag on-image">reversed</span>' : ""}`;
  }
  return `
    <span class="numeral">${card.n}</span>
    <svg viewBox="0 0 100 100" class="orn" aria-hidden="true">
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--gold)" stroke-width="1.6"/>
      <circle cx="50" cy="50" r="22" fill="none" stroke="var(--gold-dim)" stroke-width="0.9"/>
      <path d="M50 12 L54 44 L88 50 L54 56 L50 88 L46 56 L12 50 L46 44 Z"
            fill="none" stroke="var(--gold)" stroke-width="1.3"/>
    </svg>
    <span class="cname">${card.name}</span>
    ${reversed ? '<span class="revtag">reversed</span>' : ""}`;
}

/* ── stage 1: the question ──────────────────────────────────── */
function initAsk() {
  const chips = $("focus-chips");
  FOCUS_AREAS.forEach((f) => {
    const b = document.createElement("button");
    b.className = "chip" + (f === state.focus ? " on" : "");
    b.textContent = f;
    b.addEventListener("click", () => {
      state.focus = f;
      chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === b));
    });
    chips.appendChild(b);
  });

  $("btn-approach").addEventListener("click", () => {
    state.question = $("question").value.trim();
    show("panel-shuffle");
  });
}

/* ── stage 2: hold to shuffle ───────────────────────────────── */
function initShuffle() {
  const deck = $("deck");
  for (let i = 0; i < 5; i++) {
    const c = document.createElement("div");
    c.className = "deck-card";
    c.style.setProperty("--i", i);
    c.innerHTML = cardBackHTML();
    deck.appendChild(c);
  }

  let holdTimer = null;
  let ready = false;

  const begin = () => {
    stir();
    deck.classList.add("stirring");
    holdTimer = setTimeout(() => {
      ready = true;
      $("shuffle-title").textContent = "Release when it feels right";
      $("shuffle-hint").textContent = "✦ the cards are listening ✦";
    }, reduceMotion ? 400 : 1600);
  };

  const end = () => {
    clearTimeout(holdTimer);
    deck.classList.remove("stirring");
    if (!ready) return;
    stir();
    state.fan = [...DECK].sort(() => rand() - 0.5).slice(0, 14);
    buildFan();
    show("panel-pick");
  };

  deck.addEventListener("pointerdown", begin);
  deck.addEventListener("pointerup", end);
  deck.addEventListener("pointerleave", end);
  deck.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); begin(); } });
  deck.addEventListener("keyup", (e) => { if (e.key === "Enter" || e.key === " ") end(); });
}

/* ── stage 3: pick from the fan ─────────────────────────────── */
function buildFan() {
  const fan = $("fan");
  const slots = $("slots");
  fan.innerHTML = "";
  slots.innerHTML = "";

  POSITIONS.forEach((p) => {
    const s = document.createElement("div");
    s.className = "slot";
    s.textContent = p;
    slots.appendChild(s);
  });

  const mid = (state.fan.length - 1) / 2;
  state.fan.forEach((card, i) => {
    const b = document.createElement("button");
    b.className = "fan-card";
    b.style.setProperty("--rot", `${(i - mid) * 7}deg`);
    b.setAttribute("aria-label", "Face-down card");
    b.innerHTML = cardBackHTML();
    b.addEventListener("click", () => {
      if (state.picked.length >= 3 || b.classList.contains("taken")) return;
      stir();
      state.picked.push({ card, reversed: rand() < 0.3 });
      b.classList.add("taken");
      b.setAttribute("aria-label", "Card drawn");
      slots.children[state.picked.length - 1].classList.add("filled");
      const remaining = 3 - state.picked.length;
      $("pick-title").textContent = remaining > 0
        ? `Draw ${remaining} card${remaining > 1 ? "s" : ""}`
        : "The spread is set";
      if (remaining === 0) setTimeout(buildSpread, reduceMotion ? 0 : 550);
    });
    fan.appendChild(b);
  });
}

/* ── stage 4: the spread & reading ──────────────────────────── */
function buildSpread() {
  $("spread-eyebrow").textContent = `${state.focus} · three-card spread`;
  $("spread-question").textContent = state.question ? `“${state.question}”` : "";
  const row = $("spread-row");
  row.innerHTML = "";
  $("reading").innerHTML = `<p class="hint pulse">✦ the cards are speaking ✦</p>`;

  state.picked.forEach((sel, i) => {
    const fig = document.createElement("figure");
    fig.className = "cardwrap";
    fig.innerHTML = `
      <div class="card3d ${sel.reversed ? "rev" : ""}">
        <div class="face back">${cardBackHTML()}</div>
        <div class="face front ${sel.card.image ? "has-image" : ""}">${cardFrontHTML(sel)}</div>
      </div>
      <figcaption>${POSITIONS[i]}</figcaption>`;
    row.appendChild(fig);
    setTimeout(() => fig.querySelector(".card3d").classList.add("flip"),
      reduceMotion ? 50 : 700 + i * 900);
  });

  show("panel-spread");

  setTimeout(async () => {
    const result = await generateReading({
      question: state.question,
      focus: state.focus,
      cards: state.picked,
    });
    renderReading(result);
  }, reduceMotion ? 300 : 3200);
}

function renderReading(result) {
  const el = $("reading");
  el.innerHTML = "";
  result.cards.forEach((c) => {
    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${c.position}. `;
    p.appendChild(strong);
    p.appendChild(document.createTextNode(c.text));
    el.appendChild(p);
  });
  const g = document.createElement("p");
  g.className = "guidance";
  g.textContent = result.guidance;
  el.appendChild(g);

  const again = document.createElement("button");
  again.className = "cta ghost";
  again.textContent = "Ask again";
  again.addEventListener("click", reset);
  el.appendChild(again);
}

function reset() {
  state.picked = [];
  state.fan = [];
  $("question").value = state.question;
  $("pick-title").textContent = "Draw 3 cards";
  $("shuffle-title").textContent = "Press and hold to shuffle";
  $("shuffle-hint").textContent = "your touch cuts the deck";
  show("panel-ask");
}

/* ── ambient particles ──────────────────────────────────────── */
function initParticles() {
  if (reduceMotion) return;
  const cv = $("particles");
  const ctx = cv.getContext("2d");
  let w, h;
  const dots = Array.from({ length: 46 }, () => ({
    x: Math.random(), y: Math.random(),
    r: 0.6 + Math.random() * 1.6,
    vy: 0.00018 + Math.random() * 0.00035,
    tw: Math.random() * Math.PI * 2,
  }));
  const size = () => { w = cv.width = innerWidth * 2; h = cv.height = innerHeight * 2; };
  size();
  addEventListener("resize", size);
  (function loop(t) {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.y -= d.vy; if (d.y < -0.02) d.y = 1.02;
      const a = 0.25 + 0.35 * Math.abs(Math.sin(t / 900 + d.tw));
      ctx.beginPath();
      ctx.arc(d.x * w, d.y * h, d.r * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(217,179,106,${a})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  })(0);
}

/* ── boot ───────────────────────────────────────────────────── */
initParticles();
initAsk();
initShuffle();

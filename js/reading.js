/* ═══════════════════════════════════════════════════════════════
   ARCANA — reading engine
   Works fully offline out of the box. To upgrade to AI-written
   readings, deploy your own endpoint (see README) and set
   READING_ENDPOINT below. The endpoint receives:
     POST { question, focus, cards:[{name, position, reversed, meaning}] }
   and must return:
     { cards:[{position, text}], guidance }
   ═══════════════════════════════════════════════════════════════ */

import { POSITIONS } from "./deck.js";

export const READING_ENDPOINT = ""; // e.g. "https://your-worker.workers.dev/reading"

/* ── position-aware sentence frames ─────────────────────────── */
const FRAMES = {
  Past: [
    (c, m) => `${c} has been working in the background of this story — ${m} shaped the ground you're standing on now.`,
    (c, m) => `Behind your question sits ${c}: ${m}. Something there set today's pattern in motion.`,
  ],
  Present: [
    (c, m) => `Right now, ${c} sits at the center of things. The energy of ${m} is active in your situation, whether or not it's comfortable.`,
    (c, m) => `${c} names the moment you're in — ${m}. This is the force your question is really circling.`,
  ],
  Future: [
    (c, m) => `Ahead, ${c} is gathering: ${m}. It describes where the current is carrying you if nothing changes course.`,
    (c, m) => `${c} waits in the near distance — ${m}. Not a verdict, but the direction the road bends.`,
  ],
};

const FOCUS_GUIDANCE = {
  Love:    "In matters of the heart, let this spread slow you down rather than speed you up — notice what the Present card asks you to feel before the Future card asks you to act.",
  Career:  "Read this spread practically: the Past card is a lesson already paid for, the Present card is your actual leverage, and the Future card is a trajectory you can still steer.",
  Growth:  "Treat these three cards as a mirror rather than a map. The pattern they trace is one you already half-know — the reading only makes it visible.",
  General: "Hold your question lightly. The thread running through these three cards matters more than any single card — follow the part of the answer you already recognize.",
};

function frame(position, cardName, meaning, seed) {
  const options = FRAMES[position];
  return options[seed % options.length](cardName, meaning);
}

/* ── local reading ──────────────────────────────────────────── */
export function localReading({ question, focus, cards }) {
  const seed = (question || "").length + cards[0].card.name.length;
  const cardTexts = cards.map((sel, i) => {
    const meaning = sel.reversed ? sel.card.rev : sel.card.up;
    const name = sel.card.name + (sel.reversed ? ", reversed," : "");
    let text = frame(POSITIONS[i], name, meaning, seed + i);
    if (sel.reversed) {
      text += " Reversed, its energy turns inward — look for it in what you're holding back rather than what's happening to you.";
    }
    return { position: POSITIONS[i], text };
  });
  const arc = cards.some((c) => c.reversed)
    ? "There is friction in this spread — at least one card arrives reversed, which usually means the obstacle is internal and therefore movable."
    : "The three cards fall upright — the path they describe is open, and the main variable is whether you walk it.";
  return {
    cards: cardTexts,
    guidance: `${arc} ${FOCUS_GUIDANCE[focus] || FOCUS_GUIDANCE.General}`,
  };
}

/* ── main entry: try AI endpoint, fall back to local ────────── */
export async function generateReading(payload) {
  if (READING_ENDPOINT) {
    try {
      const res = await fetch(READING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: payload.question,
          focus: payload.focus,
          cards: payload.cards.map((sel, i) => ({
            name: sel.card.name,
            position: POSITIONS[i],
            reversed: sel.reversed,
            meaning: sel.reversed ? sel.card.rev : sel.card.up,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.cards) && data.guidance) return data;
      }
    } catch (err) {
      console.warn("Reading endpoint failed, using local engine:", err);
    }
  }
  return localReading(payload);
}

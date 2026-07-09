# Arcana — Tarot Readings

A tarot reading website with a touch-driven shuffle ritual, animated card draws, and question-aware three-card readings. No build step, no dependencies — pure HTML, CSS, and JavaScript, ready for GitHub Pages.

## Features

- **Ask stage** — free-text question plus a focus area (Love, Career, Growth, General) that shapes the reading's tone.
- **Shuffle ritual** — press and hold the deck; the user's own touch timing seeds the random draw, and they release when it feels right.
- **Fan draw** — pick three face-down cards from an arced fan.
- **Animated spread** — cards flip into Past / Present / Future positions; reversed cards (~30% chance) render upside down and change the interpretation.
- **Reading engine** — position-aware, orientation-aware readings generated locally, with an optional hook for AI-written readings via your own endpoint.
- **Generated artwork** — all 22 Major Arcana have AI-generated art in a consistent hand-carved coil style, derived from a single reference drawing.
- Respects `prefers-reduced-motion`, keyboard-accessible shuffle and draw.

## Run locally

Because the app uses ES modules, open it through a local server rather than double-clicking the file:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub and push this folder:

   ```bash
   git init
   git add .
   git commit -m "Arcana tarot site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/arcana.git
   git push -u origin main
   ```

2. In the repository: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
3. Your site goes live at `https://YOUR_USERNAME.github.io/arcana/` within a minute or two.

## Adding card artwork

Card art lives in `js/deck.js`. Each card has an `image` field:

- `image: null` → the card renders a styled ornamental face with its name and numeral.
- `image: "https://…"` → the card renders the artwork full-bleed.

All 22 Major Arcana point at generated images on a CDN. **Recommended before going live:** download all images into an `assets/` folder and reference them locally (`image: "assets/the-sun.png"`) so the deck doesn't depend on external hosting you don't control.

To generate the Minor Arcana (or regenerate any card) in the same style, reuse this prompt formula with your style reference image:

> Tarot card '[CARD NAME]' in the exact artistic style of the reference image: dense sculptural swirling coils rendered like carved painted relief, thick rope-like organic waves filling every surface, circular medallion composition with radial symmetry. [CARD-SPECIFIC CENTRAL MOTIF]. Palette: muted slate blue-grey, deep forest green lower waves, [CARD-SPECIFIC ENERGY COLOR] as the energy color, bone-white glowing orb. Tall tarot card format with a thin carved border frame, no text.

## Upgrading to AI-written readings

The built-in reading engine works offline and is genuinely position- and orientation-aware. For fully AI-written readings, deploy a small serverless endpoint that holds your LLM API key (never put an API key in this repo — it's public, client-side code).

1. Deploy something like this Cloudflare Worker (free tier is fine):

   ```js
   export default {
     async fetch(request, env) {
       if (request.method === "OPTIONS") {
         return new Response(null, { headers: cors() });
       }
       const { question, focus, cards } = await request.json();
       const cardDesc = cards
         .map((c) => `${c.position}: ${c.name}${c.reversed ? " (reversed)" : ""} — ${c.meaning}`)
         .join("\n");
       const res = await fetch("https://api.anthropic.com/v1/messages", {
         method: "POST",
         headers: {
           "content-type": "application/json",
           "x-api-key": env.ANTHROPIC_API_KEY,
           "anthropic-version": "2023-06-01",
         },
         body: JSON.stringify({
           model: "claude-sonnet-4-6",
           max_tokens: 1000,
           messages: [{
             role: "user",
             content: `You are a warm, insightful tarot reader. The querent asked: "${question || "an open reading"}" (focus: ${focus}).\n\nTheir three-card spread:\n${cardDesc}\n\nRespond with JSON only, no markdown fences: {"cards":[{"position":"Past","text":"2-3 sentences weaving this card into their question"},{"position":"Present","text":"..."},{"position":"Future","text":"..."}],"guidance":"2-3 sentences tying the three together"}. Speak directly to the querent, be specific to their question, never fatalistic.`,
           }],
         }),
       });
       const data = await res.json();
       const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
       return new Response(text.replace(/```json|```/g, "").trim(), {
         headers: { "content-type": "application/json", ...cors() },
       });
     },
   };
   const cors = () => ({
     "access-control-allow-origin": "*",
     "access-control-allow-methods": "POST, OPTIONS",
     "access-control-allow-headers": "content-type",
   });
   ```

   Set `ANTHROPIC_API_KEY` as a Worker secret: `wrangler secret put ANTHROPIC_API_KEY`.

2. In `js/reading.js`, set:

   ```js
   export const READING_ENDPOINT = "https://your-worker.workers.dev";
   ```

If the endpoint is unset or fails, the site silently falls back to the local engine — it never breaks.

## Project structure

```
arcana/
├── index.html        # markup for all four stages
├── css/styles.css    # full design system
└── js/
    ├── app.js        # flow: ask → shuffle → pick → spread
    ├── deck.js       # 22 Major Arcana data + artwork URLs
    └── reading.js    # local reading engine + optional AI endpoint hook
```

## Roadmap ideas

- Generate the 56 Minor Arcana in the same style.
- A matching generated card-back design to replace the SVG pattern.
- Daily card page with a shareable image (`/daily`).
- Three.js upgrade: foil shader on card backs, physical shuffle arcs.
- More spreads: single card, Celtic Cross.

---

*For reflection and entertainment. The cards illuminate — you decide.*

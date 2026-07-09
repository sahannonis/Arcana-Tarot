/* ═══════════════════════════════════════════════════════════════
   ARCANA — deck data
   The 22 Major Arcana, all with generated artwork in a consistent
   hand-carved coil style. Recommended: download these images into
   /assets and reference them locally so the deck doesn't depend
   on external hosting (see README).
   ═══════════════════════════════════════════════════════════════ */

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3FDRL2CIOJhN1pey8CaY2rFGxmH";

export const DECK = [
  { n: "0",     name: "The Fool",            up: "beginnings, spontaneity, a leap of faith",        rev: "recklessness, hesitation at the edge",        image: `${CDN}/hf_20260709_064925_eca55994-a8db-4234-b078-29ec3b0a0d6d.png` },
  { n: "I",     name: "The Magician",        up: "willpower, skill, making it real",                rev: "scattered talent, illusion of control",       image: `${CDN}/hf_20260709_064936_8d86c16e-508e-445c-acc2-f4d9cdb37f2a.png` },
  { n: "II",    name: "The High Priestess",  up: "intuition, the inner voice, hidden knowledge",    rev: "ignored instincts, secrets kept too long",    image: `${CDN}/hf_20260709_063932_9ebf621b-b47c-4784-afc6-5c80044e2924.png` },
  { n: "III",   name: "The Empress",         up: "abundance, nurture, creative flow",               rev: "creative block, giving without receiving",    image: `${CDN}/hf_20260709_064947_cf4b252b-ddda-41f1-8248-945b5407f751.png` },
  { n: "IV",    name: "The Emperor",         up: "structure, authority, steady foundations",        rev: "rigidity, control gripped too tight",         image: `${CDN}/hf_20260709_065001_173747ef-eea1-46e5-9c35-3563ce4136de.png` },
  { n: "V",     name: "The Hierophant",      up: "tradition, guidance, shared belief",              rev: "questioning convention, finding your own way", image: `${CDN}/hf_20260709_065012_2b7d662d-c686-4481-931e-2135779a9980.png` },
  { n: "VI",    name: "The Lovers",          up: "union, alignment, a meaningful choice",           rev: "disharmony, a choice avoided",                image: `${CDN}/hf_20260709_065024_74c0d5a9-d545-4ead-99a7-1af197daaaaa.png` },
  { n: "VII",   name: "The Chariot",         up: "drive, momentum, disciplined victory",            rev: "scattered force, direction lost",             image: `${CDN}/hf_20260709_065035_739285d1-e471-4858-b6d7-c80b3ea4973d.png` },
  { n: "VIII",  name: "Strength",            up: "courage, patience, quiet power",                  rev: "self-doubt, force where gentleness serves",   image: `${CDN}/hf_20260709_065047_0952d64c-0817-4713-ad7f-25e3fb8dcf5a.png` },
  { n: "IX",    name: "The Hermit",          up: "reflection, solitude, inner guidance",            rev: "isolation, withdrawing too far",              image: `${CDN}/hf_20260709_065106_330af525-c6b4-485f-9542-57bf9e4d0527.png` },
  { n: "X",     name: "Wheel of Fortune",    up: "cycles, a turning point, fate in motion",         rev: "resisting change, a cycle overstayed",        image: `${CDN}/hf_20260709_065117_da69298a-bcb0-47b3-bc71-0357b42f10c6.png` },
  { n: "XI",    name: "Justice",             up: "fairness, truth, cause and effect",               rev: "imbalance, accountability avoided",           image: `${CDN}/hf_20260709_065126_dafd9acf-85ea-47ea-9e92-7c3cc5ffa217.png` },
  { n: "XII",   name: "The Hanged Man",      up: "surrender, new perspective, sacred pause",        rev: "stalling, sacrifice without meaning",         image: `${CDN}/hf_20260709_065138_09911f52-fc3b-4c73-a443-aca8f9913bfb.png` },
  { n: "XIII",  name: "Death",               up: "transformation, endings that free you",           rev: "clinging to what has already ended",          image: `${CDN}/hf_20260709_065153_8471bdb8-fe85-4741-aadd-9dea5bdb6d7a.png` },
  { n: "XIV",   name: "Temperance",          up: "balance, patience, the middle path",              rev: "excess, forcing what needs blending",         image: `${CDN}/hf_20260709_065203_44cd064b-1c20-4aae-9f99-03d4b9198614.png` },
  { n: "XV",    name: "The Devil",           up: "attachment, temptation, naming your chains",      rev: "release, breaking a binding pattern",         image: `${CDN}/hf_20260709_065213_f564d9d8-13df-4c72-a492-a6ca579be0fd.png` },
  { n: "XVI",   name: "The Tower",           up: "sudden change, revelation, necessary collapse",   rev: "disaster averted, fear of the fall",          image: `${CDN}/hf_20260709_063919_d6578154-f444-4ce6-a239-09b479f373f4.png` },
  { n: "XVII",  name: "The Star",            up: "hope, renewal, quiet faith restored",             rev: "discouragement, faith flickering",            image: `${CDN}/hf_20260709_065223_e04a9d15-cb39-4fe3-a141-fc2efbb69e2a.png` },
  { n: "XVIII", name: "The Moon",            up: "dreams, intuition, the half-seen path",           rev: "clarity emerging, illusion dissolving",       image: `${CDN}/hf_20260709_063907_7c0461d8-71da-49e5-a0cb-7a20f64dc39d.png` },
  { n: "XIX",   name: "The Sun",             up: "joy, vitality, unclouded success",                rev: "temporary clouds, the inner child waiting",   image: `${CDN}/hf_20260709_063857_30992e9d-965b-468e-ac67-1b1259973ba8.png` },
  { n: "XX",    name: "Judgement",           up: "awakening, reckoning, a clear call",              rev: "self-doubt, a call left unanswered",          image: `${CDN}/hf_20260709_065235_46863bf3-7bc6-4828-b305-ad9ba00d53f7.png` },
  { n: "XXI",   name: "The World",           up: "completion, wholeness, arrival",                  rev: "loose ends, the last step untaken",           image: `${CDN}/hf_20260709_065247_713a6715-f31a-48ca-b2d2-2dd93e416b8f.png` },
];

export const POSITIONS = ["Past", "Present", "Future"];
export const FOCUS_AREAS = ["Love", "Career", "Growth", "General"];

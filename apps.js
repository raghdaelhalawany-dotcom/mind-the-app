// Five INVENTED apps for the demo. Do not replace them with real apps until a
// person has checked the evidence and the app maker has had time to respond.
// "no" lists mismatches, "unknown" lists missing evidence. The rest is "yes".
import { CRITERIA } from "./criteria.js";

const make = (app) => ({
  ...app,
  answers: Object.fromEntries(
    CRITERIA.map((c) => [
      c.id,
      app.no.includes(c.id) ? "no" : app.unknown.includes(c.id) ? "unknown" : "yes",
    ])
  ),
});

export const APPS = [
  { id: "a1", name: "Demo app A", version: "3.2", checked: "2026-12-10",
    about: { en: "Mood diary with an AI chat", nl: "Stemmingsdagboek met AI-chat" },
    no: ["ads", "named", "training", "howlong", "twostep"], unknown: ["abroad", "provider"] },
  { id: "a2", name: "Demo app B", version: "1.8", checked: "2026-12-12",
    about: { en: "AI planner for people with ADHD", nl: "AI-planner voor mensen met ADHD" },
    no: ["provider", "howlong"], unknown: ["crisis"] },
  { id: "a3", name: "Demo app C", version: "5.0", checked: "2026-12-15",
    about: { en: "AI companion for lonely moments", nl: "AI-maatje voor eenzame momenten" },
    no: ["isai", "crisis", "delete", "minimum", "noname"], unknown: ["training", "encrypted", "provider"] },
  { id: "a4", name: "Demo app D", version: "2.1", checked: "2026-12-16",
    about: { en: "Breathing exercises with AI tips", nl: "Ademoefeningen met AI-tips" },
    no: [], unknown: ["twostep", "abroad"] },
  { id: "a5", name: "Demo app E", version: "4.4", checked: "2026-12-18",
    about: { en: "AI journal that runs on your phone", nl: "AI-dagboek dat op je telefoon draait" },
    no: [], unknown: [] },
].map(make);

import React, { useState } from "react";
import { CRITERIA, CRITERIA_VERSION, TOPICS, sourceText } from "./criteria.js";
import { rate } from "./engine.js";
import { APPS } from "./apps.js";
import { TEXT } from "./text.js";

const LOOK = {
  serious: { mark: "!", box: "bg-[#a4161a] text-white" },
  concern: { mark: "~", box: "bg-[#ffd9b8] text-[#5c2a00]" },
  unknown: { mark: "?", box: "bg-[#e4dfe6] text-[#3b1f3f]" },
  ok: { mark: "✓", box: "bg-[#cfe8e4] text-[#0d443d]" },
};
const FOCUS = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#e2492f]";
const BUTTON = `min-h-[44px] rounded-lg px-4 font-semibold ${FOCUS}`;

function Badge({ status, label }) {
  const look = LOOK[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-sm font-semibold ${look.box}`}>
      <span aria-hidden="true">{look.mark}</span>{label}
    </span>
  );
}

function Letter({ t, app }) {
  const [note, setNote] = useState("");
  const text = t.letterText(app);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setNote(t.copied); }
    catch { setNote(t.select); }
  };
  return (
    <section className="mt-10">
      <h3 className="text-xl font-bold">{t.letter}</h3>
      <p className="mt-1">{t.letterIntro}</p>
      <textarea readOnly aria-label={t.letter} value={text} rows={12}
        className={`mt-3 w-full rounded-lg border border-[#8d7a91] bg-white p-3 text-base ${FOCUS}`} />
      <div className="mt-2 flex items-center gap-3">
        <button type="button" onClick={copy} className={`${BUTTON} bg-[#3b1f3f] text-white`}>{t.copy}</button>
        <span role="status">{note}</span>
      </div>
    </section>
  );
}

function Result({ t, lang, result, app }) {
  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {result.topics.map((topic) => (
          <li key={topic.id} className={`rounded-xl p-4 ${LOOK[topic.status].box}`}>
            <span className="block text-3xl font-bold" aria-hidden="true">{LOOK[topic.status].mark}</span>
            <span className="mt-2 block font-bold">{topic.name[lang]}</span>
            <span className="block text-sm">{t.status[topic.status]}</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-bold">{t.actions}</h3>
          {result.actions.length === 0 ? <p className="mt-2">{t.noActions}</p> : (
            <ol className="mt-3 list-decimal space-y-3 pl-6">
              {result.actions.map((a) => <li key={a.id}>{a.act[lang]}</li>)}
            </ol>
          )}
          <Letter key={app + lang} t={t} app={app} />
        </div>
        <div>
          <h3 className="text-xl font-bold">{t.details}</h3>
          {result.topics.map((topic) => (
            <div key={topic.id} className="mt-4">
              <h4 className="font-bold">{topic.name[lang]}</h4>
              <ul className="divide-y divide-[#d9cfdb]">
                {topic.findings.map((f) => (
                  <li key={f.id} className="py-3">
                    <p>{f.q[lang]}</p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <Badge status={f.status} label={t.single[f.status]} />
                      <span>{t.source}: {sourceText(f.source, lang)}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SelfCheck({ t, lang }) {
  const [answers, setAnswers] = useState({});
  const done = Object.keys(answers).length;
  return (
    <div>
      <h2 className="text-3xl font-bold">{t.self}</h2>
      <p className="mt-2 max-w-[65ch]">{t.selfIntro}</p>
      {TOPICS.map((topic) => (
        <section key={topic.id} className="mt-8">
          <h3 className="text-xl font-bold">{topic.name[lang]}</h3>
          {CRITERIA.filter((c) => c.topic === topic.id).map((c) => (
            <fieldset key={c.id} className="mt-4 border-t border-[#d9cfdb] pt-3">
              <legend className="float-left w-full">{c.q[lang]}</legend>
              <div className="clear-both flex flex-wrap gap-2 pt-2">
                {["yes", "no", "unknown"].map((v) => (
                  <label key={v} className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 ${answers[c.id] === v ? "border-[#3b1f3f] bg-[#3b1f3f] text-white" : "border-[#8d7a91] bg-white"}`}>
                    <input type="radio" name={c.id} checked={answers[c.id] === v} className="h-4 w-4 accent-[#e2492f]"
                      onChange={() => setAnswers({ ...answers, [c.id]: v })} />
                    {t[v]}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </section>
      ))}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <p role="status">{done} / {CRITERIA.length} {t.answered}</p>
        {done > 0 && <button type="button" onClick={() => setAnswers({})} className={`${BUTTON} border border-[#3b1f3f]`}>{t.clear}</button>}
      </div>
      {done > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-3xl font-bold">{t.result}</h2>
          <Result t={t} lang={lang} result={rate(answers)} app={t.thisApp} />
        </section>
      )}
    </div>
  );
}

export default function PrivacyCheck() {
  const [lang, setLang] = useState("en");
  const [view, setView] = useState("home"); // "home", "self" or an app id
  const [query, setQuery] = useState("");
  const t = TEXT[lang];
  const app = APPS.find((a) => a.id === view);
  const found = APPS.filter((a) => `${a.name} ${a.about.en} ${a.about.nl}`.toLowerCase().includes(query.trim().toLowerCase()));
  const go = (v) => { setView(v); window.scrollTo(0, 0); };

  return (
    <div lang={lang} className="min-h-screen bg-white text-base leading-relaxed text-[#2a1530]">
      <p className="bg-[#e2492f] px-4 py-2 text-center text-sm font-bold text-[#1d0b20]">{t.demo}</p>
      <header className="bg-[#3b1f3f] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={() => go("home")} className={`min-h-[44px] text-lg font-bold ${FOCUS}`}>{t.name}</button>
            <div className="flex gap-1">
              {["en", "nl"].map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                  className={`${BUTTON} ${lang === l ? "bg-white text-[#3b1f3f]" : "text-white"}`}>{l === "en" ? "English" : "Nederlands"}</button>
              ))}
            </div>
          </div>
          {view === "home" && (
            <div className="pt-10">
              <h1 className="max-w-[20ch] text-4xl font-bold leading-[1.08] sm:text-5xl">{t.title}</h1>
              <p className="mt-4 max-w-[55ch] text-lg">{t.intro}</p>
              <label htmlFor="q" className="mt-8 block font-semibold">{t.search}</label>
              <input id="q" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
                className={`mt-2 h-14 w-full max-w-xl rounded-lg border-0 bg-white px-4 text-lg text-[#2a1530] ${FOCUS}`} />
            </div>
          )}
          {app && (
            <div className="pt-8">
              <h1 className="text-4xl font-bold sm:text-5xl">{app.name}</h1>
              <p className="mt-2 text-lg">{app.about[lang]}</p>
              <p className="mt-2 text-sm">{t.version} {app.version}. {t.checked} {app.checked}. {t.criteria} {CRITERIA_VERSION}.</p>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {view !== "home" && <button type="button" onClick={() => go("home")} className={`${BUTTON} mb-8 border border-[#3b1f3f]`}>{t.back}</button>}
        {view === "home" && (
          <>
            <h2 className="text-2xl font-bold">{t.apps}</h2>
            {found.length === 0 && <p className="mt-3">{t.none}</p>}
            <ul className="mt-2 divide-y divide-[#d9cfdb]">
              {found.map((a) => {
                const r = rate(a.answers);
                return (
                  <li key={a.id}>
                    <button type="button" onClick={() => go(a.id)}
                      className={`flex w-full flex-wrap items-center justify-between gap-3 py-5 text-left hover:bg-[#f6f0f7] ${FOCUS}`}>
                      <span><span className="block text-xl font-bold underline underline-offset-4">{a.name}</span><span>{a.about[lang]}</span></span>
                      <Badge status={r.status} label={t.status[r.status]} />
                    </button>
                  </li>
                );
              })}
            </ul>
            <button type="button" onClick={() => go("self")} className={`${BUTTON} mt-6 bg-[#3b1f3f] text-white`}>{t.self}</button>
            <section className="mt-12 max-w-[65ch]">
              <h2 className="text-2xl font-bold">{t.how}</h2>
              <p className="mt-2">{t.howText}</p>
            </section>
          </>
        )}
        {app && <Result t={t} lang={lang} result={rate(app.answers)} app={app.name} />}
        {view === "self" && <SelfCheck t={t} lang={lang} />}
      </main>
      <footer className="bg-[#f1e8f2]"><p className="mx-auto max-w-6xl px-4 py-6 text-sm sm:px-6">{t.foot}</p></footer>
    </div>
  );
}

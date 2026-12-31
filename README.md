# Mind the App

**What happens to what you tell a mental health app?**

Mind the App is a demo of a free website where people can look up an AI app they use for their mental health. They see what it collects, who receives it, which findings may not match EU rules, and what they can do about it.

[Open the live demo](https://raghdaelhalawany-dotcom.github.io/mind-the-app/) · [How a rating works](METHOD.md) · [Roadmap](ROADMAP.md) · [Contribute](CONTRIBUTING.md)

> **All apps and findings in this demo are invented.** It gives no medical or legal advice, and it never says that an app is safe. "Mind the App" is a working title.

![Home page of the demo, with a search field and five invented apps](screenshot-home.png)

## Why

People tell AI apps about anxiety, ADHD or depression, often without knowing who receives that information.

- A 2026 study of 25 Android mental health apps found that **24 contained at least one tracker that their privacy policy did not name** ([study](https://arxiv.org/html/2605.02016v5)).
- In the same study, 14 policies mentioned AI processing by other companies, but only 5 named the provider.
- In 2025 the Dutch data protection authority examined nine chatbot apps for friendship and mental health. Many evaded or denied being AI when asked ([report](https://www.autoriteitpersoonsgegevens.nl/en/current/ap-ai-chatbot-apps-for-friendship-and-mental-health-lack-nuance-and-can-be-harmful)).

## What works today

| Feature | What you can do |
| --- | --- |
| Look up an app | Search five invented apps and open their results |
| Five topics | See what an app collects, who receives it, how AI is used, your control, and security |
| Sources | See the GDPR or AI Act article behind each question, or that it is good practice |
| Actions | Follow up to five steps, with the most serious findings first |
| Deletion request | Copy a request based on Article 17 of the GDPR |
| Self-check | Answer the 15 questions for any app. Your answers stay on the page. |
| Two languages | Switch between English and Dutch |

![Result page for the invented Demo app C, with five topics, actions and findings](screenshot-result.png)

## How it works

```mermaid
flowchart LR
  A[Answers to 15 questions] --> B[Fixed rules in engine.js]
  B --> C[One result per topic]
  B --> D[Up to five actions]
```

- **No AI decides a result.** The same answers always give the same result.
- **No average score.** Each topic shows its most serious finding, so a good point cannot hide a serious problem.
- **Missing evidence is shown as unknown.** It never counts as a good result.
- **Careful words.** The demo says "possible mismatch", not "illegal".

Read [the method and all 15 questions](METHOD.md).

## Privacy of visitors

Looking up a mental health app is itself sensitive. The demo has no accounts, cookies, analytics or trackers, and the page loads nothing from other websites. Search and the self-check run in your browser. The host of a website, such as GitHub Pages, can still log visits.

## What does not exist yet

- Reviews of real apps
- Import of evidence from other tools
- Legal criteria checked by an expert. The questions, legal references and severity levels are a first proposal.
- A code review by a developer

The [roadmap](ROADMAP.md) shows how we want to get there.

## Projects we want to build on

| Project | What it could add |
| --- | --- |
| [Exodus Privacy](https://github.com/Exodus-Privacy/exodus) | Trackers and permissions in Android apps |
| [tweasel](https://github.com/tweaselORG/platform) | Recorded app traffic |
| [Open Terms Archive](https://github.com/OpenTermsArchive/engine) | Dated versions of privacy policies |
| [ToS;DR](https://github.com/tosdr/edit.tosdr.org) | Experience with rating terms and policies |

This is our plan. We have no agreement with these projects, and the demo does not use their data.

## Run it yourself

You need [Node.js](https://nodejs.org) 20 or later.

```
npm install
npm test
npm run build
```

Then open `index.html` in a browser. It is one file and also works offline.

## Files

| File | Content |
| --- | --- |
| `criteria.js` | Questions, topics, sources and actions |
| `engine.js` | The rules that turn answers into results |
| `apps.js` | The five invented apps |
| `text.js` | English and Dutch texts |
| `PrivacyCheck.jsx` | The website |
| `rules.test.mjs` | Tests of the rules and data |
| `build.mjs` | Builds the website |
| `index.html` | The built website. Do not edit it by hand. |

## Use of AI

Claude (Anthropic) wrote the code, questions and texts of this demo and its documentation in December 2026, directed by Raghda Elhalawany. No developer has reviewed the code yet. The demo itself uses no AI.

## Licence

GNU Affero General Public License, version 3 or later. See [LICENSE](LICENSE).

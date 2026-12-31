# Mind the App (demo)

A demo of a website that checks the privacy and EU compliance of AI apps people use for their mental health. "Mind the App" is a working title.

**All apps and findings in this demo are invented.** The demo gives no medical or legal advice, and it never says that an app is safe.

## What works today

- Five invented apps, with a result for each of five topics: what the app collects, who receives it, how AI is used, your control, and security
- 15 draft questions, each with a source such as a GDPR or AI Act article, or marked as good practice
- Fixed rules that decide each result, without AI
- A list of actions, and a deletion request to copy
- A self-check where you answer the questions for any app
- English and Dutch

Each topic shows its most serious finding. There is no average score, because a good result on one point must not hide a serious problem on another. Missing evidence is shown as unknown.

## What does not exist yet

- Reviews of real apps
- Import of evidence from tools such as Exodus Privacy, tweasel and Open Terms Archive
- Legal criteria checked by an expert. The questions, legal references and severity levels are a first proposal.

## Run it

You need [Node.js](https://nodejs.org) 20 or later.

```
npm install
npm test
npm run build
```

Then open `dist/index.html` in a browser.

## Files

| File | Content |
| --- | --- |
| `src/criteria.js` | Questions, topics, sources and actions |
| `src/engine.js` | The rules that turn answers into results |
| `src/apps.js` | The five invented apps |
| `src/text.js` | English and Dutch texts |
| `src/PrivacyCheck.jsx` | The website |
| `test/rules.test.mjs` | Tests of the rules and data |

## Use of AI

Claude (Anthropic) wrote the code, questions and texts of this demo in December 2026, directed by Raghda Elhalawany. No developer has reviewed the code yet. The demo itself uses no AI.

## Licence

GNU Affero General Public License, version 3 or later. See [LICENSE](LICENSE).

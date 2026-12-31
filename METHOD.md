# How a rating works

Criteria version 0.1 (demo). These questions, sources and severity levels are a first proposal. **No legal expert has checked them yet.**

## From answer to result

Each question gets one of three answers.

| Answer | Finding |
| --- | --- |
| Yes | Found |
| No | Possible mismatch, or possible serious mismatch, depending on the severity level |
| Don't know, or no answer | Unknown |

Then these rules apply:

1. A topic shows its most serious finding. The order is: serious, concern, unknown, found.
2. Unknown ranks above found. An app with missing evidence cannot get a good result.
3. The overall result of an app follows the same order.
4. The actions come from the serious findings first, then the concerns, with a maximum of five.

The rules are in [engine.js](engine.js). They use no AI and no network.

### Example

The invented Demo app D has no mismatches, but two answers are unknown: whether data leaves Europe, and whether an account can have a second login step. Its overall result is therefore "Not enough evidence", and not "No concerns found".

## The 15 questions

### What it collects

| Id | Question | If not | Source |
| --- | --- | --- | --- |
| `minimum` | Does the app ask only for information it needs? | Concern | GDPR Art. 5(1)(c) |
| `health` | Does it explain why it may use your health information? | Serious | GDPR Art. 6 and 9 |

### Who receives it

| Id | Question | If not | Source |
| --- | --- | --- | --- |
| `named` | Does the privacy policy tell you who receives your data? | Serious | GDPR Art. 13(1)(e) |
| `ads` | Is the app free of advertising trackers? | Serious | GDPR Art. 9; ePrivacy Directive Art. 5(3) |
| `abroad` | Does it say whether data leaves Europe? | Concern | GDPR Art. 13(1)(f) |

### How AI is used

| Id | Question | If not | Source |
| --- | --- | --- | --- |
| `isai` | Is it clear that you are talking to an AI? | Serious | EU AI Act Art. 50(1) |
| `provider` | Does it name the AI company that receives your chats? | Concern | GDPR Art. 13(1)(e) |
| `training` | Can you stop your chats from being used to train AI? | Serious | GDPR Art. 5(1)(b), 6 and 9 |
| `crisis` | Does it point you to human help in a crisis? | Serious | Good practice, not a specific legal duty |

### Your control

| Id | Question | If not | Source |
| --- | --- | --- | --- |
| `delete` | Can you delete your chats and your account? | Serious | GDPR Art. 17 |
| `copy` | Can you get a copy of your data? | Concern | GDPR Art. 15 and 20 |
| `howlong` | Does it say how long your data is kept? | Concern | GDPR Art. 13(2)(a) |
| `noname` | Can you use it without your real name? | Concern | Good practice; see GDPR Art. 25 |

### Security

| Id | Question | If not | Source |
| --- | --- | --- | --- |
| `encrypted` | Is your data sent over a secure connection? | Serious | GDPR Art. 32 |
| `twostep` | Can you protect your account with a second step? | Concern | Good practice; see GDPR Art. 32 |

## What a result does not tell you

- It does not say that an app is safe, or that it breaks the law. Whether a duty applies can depend on facts that are not public.
- It says nothing about the quality of the help or advice that an app gives.
- Nobody can see from outside what happens on a company's servers.
- An app can change after a review. That is why each result shows an app version, a date and a criteria version.

## Sources

- [GDPR, Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [AI Act, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [ePrivacy Directive 2002/58/EC](https://eur-lex.europa.eu/eli/dir/2002/58/oj)

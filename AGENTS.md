# Next Stop Polish: guide for people and coding agents

An interactive Polish course for English speakers, from A1 to B1. It is a static site: plain HTML, CSS and JavaScript, with no framework, no build step and no dependencies. Keep it that way unless there is a strong reason.

- Live site: <https://next-stop-polish.vercel.app>
- Every push to `main` deploys to that address, so check your change first.

## Commands

```bash
python3 -m http.server 8000   # run it, then open http://localhost:8000
node tools/check.js           # check the course content and the syntax of app.js
```

Run `node tools/check.js` after every content change. It must end with "No problems found." There are no automated tests of the interface, so open the page and try what you changed, at laptop width and at phone width (390 px).

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | Page frame, menu and the list of scripts. Order matters: content first, `app.js` last |
| `app.css` | All styles. Colours are variables at the top, with a light and a dark value each |
| `app.js` | All logic, in sections marked `/* ---------- name ---------- */` |
| `content-a1.js`, `content-a1b.js`, `content-a2.js`, `content-a2b.js`, `content-b1.js` | Topics |
| `content-life.js` | Extra questions, added to A1 and A2 topics |
| `content-test.js` | `TESTQ`: questions used only in each topic's test |
| `lectures.js` | `LECTURES`: the longer explanations on the Grammar screen |
| `exam.js`, `state.js` | telc B1 style tasks, and a practice paper for the Polish state exam |
| `talk.js` | Role-play situations for the Talk screen |
| `syn.js` | English meanings that are too close to offer as wrong answers for each other |
| `alias.js` | Old id to new id, for questions that were reworded |
| `cloud.js` | Optional Google sign-in with Firebase. Off while `CLOUD_CONFIG` is `null` |
| `firestore.rules` | Who may read and write the online progress. Paste it into the Firebase console after a change; it doesn't deploy by itself |
| `tools/check.js` | The content check. Not part of the site |

To find your way in `app.js`, search for these: `today` (first screen), `session` (builds a daily round), `actions` (what buttons do), `drill` and `result` (ask a question, show the answer), `wordOrder` (dragging words), `card` (word cards), `mergeIn` (combines saved progress), `lectureHtml` (turns a lecture's text into a page), `route` (switches screens).

## Content format

A topic is an object in `UNITS`:

- `id` such as `a1-5`, `lv` (`A1`, `A2` or `B1`), `t` (title), `goal`, and `sk` (the skill it counts towards)
- `rule`: a list of short explanations. Simple HTML such as `<b>` is allowed
- `tab`: a table, with the header row first
- `w`: words, one per line
- `d`: practice questions, one per line

Words: `Polish|English` or `Polish|English|example sentence|its English`

Questions: `kind|question|answer|why|wrong forms|English meaning`

```
c|Mam ___.|brata;brat;bratem|Mieć takes the accusative.||I have a brother.
t|Ja ___ (pracować) w banku.|pracuję|Ja ends in -ę.|pracuje;pracujesz;pracują|I work in a bank.
o|I live in Krakow.|Mieszkam w Krakowie|W takes the locative.
```

- `c` is multiple choice. The options are separated by `;`, with the right one first. The page shuffles them.
- `t` is a missing word. It shows options first, and asks for typing when it comes back on a later day. Other accepted answers are separated by ` / `.
- `o` is word order. The question is the English sentence. Other accepted orders are separated by ` / `.

Rules for questions:

- Exactly one option may be right. Check that a "wrong" form doesn't also make a correct sentence.
- Wrong forms are real Polish forms of the same word where possible.
- Give the English meaning of the whole line. The page shows it only after the answer.
- Use varied sentences from adult life: work, renting, offices, travel, health. Avoid textbook filler.
- Exam tasks are written for this project. Never copy official exam papers.

### Lectures

A lecture in `lectures.js` has `id`, `g` (its group in the list), `t` (title), `s` (one-line summary), `u` (ids of the topics its practice button uses) and `x` (the text). In `x`, every line is one block, with no empty lines:

```
# A heading
A paragraph. *Polish words* go between stars and are shown in bold.
> Czytam książkę.|I'm reading a book.
|Gender|pl:Example
|feminine|dobra kawa
! A tip, shown in a tinted box.
```

- `>` is an example with a speaker. It always needs its English.
- `|` is a table row, and the first row is the header. `pl:` marks a column of Polish, where every cell gets a speaker. Words in brackets are shown but not read aloud.
- Two tables can follow each other: a row that starts with the same word as the header, or has another number of cells, opens a new one.
- `*stars*` don't work inside examples or `pl:` columns.
- Lectures link both ways: each topic page links to the lectures that list it in `u`.

### Common changes

- **Add a practice question:** add a line to the topic's `d`.
- **Add a test question:** add a line under the topic's id in `content-test.js`. Don't repeat a practice question.
- **Reword a question:** its id is a hash of question plus answer, so it changes. Add `"old id": "new id"` to `alias.js`, or learners lose their history for it. Changing only the explanation, wrong forms (kind `t`) or English is safe.
- **Add a topic:** add it to a content file, add its number to `ORDER` in `app.js`, and add at least 6 questions to `content-test.js`. A topic needs at least 9 practice questions. If a column of its table isn't Polish to read aloud, list that column in `QUIET` in `app.js`.
- **Add a missing-letter question:** it also needs an entry in `LETTERS` in `app.js`.

## How learning works

Keep these behaviours when you change the code:

- A question answered right is not asked again soon. It rests for 3, 7, 21 and then 60 days (`REST`). A wrong one comes back in the same round (`comeBack`), at most twice and never straight after itself, because the same empty screen looks like a freeze. It stays in the mistake notebook until it is right on two different days.
- When a round runs out of questions, it adds new words or gets shorter. It never repeats questions that are resting.
- A topic is finished at 80% in its test. The test uses questions the learner hasn't practised.
- Word cards always offer four answers. The learner never rates their own answer.
- A typed answer without Polish marks counts as right, with the correct spelling shown. The exception is when the plain spelling is another real form (`gazeta` for `gazetę`): then the page asks for the letter first.
- Practice suggests its grammar lecture first (`suggest`): on Today, on the topic page and on the first screen of a round. It can always be skipped, and the lecture leads back to the practice. `lessonOf` picks the lecture, and `BEFORE` holds the exceptions. Topics with no lecture get no suggestion.
- Every typed answer can be built by pressing letters (`letterKeys`): the letters of the answer mixed with those of the wrong forms. Typing on a keyboard works too.
- The page always opens on Today.
- A day counts for the streak after 10 answers.

## Saved progress

- Everything is in `localStorage`, under `polish-b1` (progress) and `polish-b1-run` (an unfinished round). Don't rename these keys, or everyone loses their progress.
- Each entry has a time `t`. When two copies meet, the newer entry wins (`mergeIn`). Set `t` whenever you change an entry.
- "Move progress" exports and imports the same data as text. Imported data is not trusted, so `addProgress` checks its shape.

## Google sign-in

- `cloud.js` holds the Firebase settings and calls. `app.js` holds the rest: `signedIn`, `follow` (keeps one online document and this browser the same), `accountView`, `goneOnline`.
- It is always optional. Firebase is loaded only when someone opens the sign-in screen or is already signed in.
- Online progress is at `users/{uid}/progress/{part}`, one document per entry of `DOCS`, stored as text. A new part needs its name in `firestore.rules`.
- On the first sign-in the browser's progress is merged into the account. If another person used the browser before, their progress is put aside and comes back when they sign in again. Never merge two people's progress.
- The values in `CLOUD_CONFIG` are public by design. Private keys and service account files must never be in this repository.

## Claude features

The same files also run as a Claude artifact. There `window.claude` exists and provides account storage, speech and the model, which Talk and the writing corrections use. On a normal website it doesn't exist, so the page falls back to `localStorage` and the device's own Polish voice, and those two features show a note instead. Always treat `window.claude` as optional.

## Style

- Look: quiet and professional, with small text, one accent colour and one main button per screen. The tram on the Today screen stays.
- Text on the page: plain English, short sentences, no jargon beyond grammar terms the lesson has explained.
- Accessibility: everything works by keyboard and touch, tap targets are about 44 px, and dragging always has an alternative.
- Put any learner input, saved data or model output through `esc()` before it goes into HTML.
- Don't use `alert`, `confirm` or `prompt`.

## Before you push

1. `node tools/check.js` finds no problems.
2. The page opens with no errors in the browser console, at laptop and phone width.
3. No personal details, keys or tokens are in the code, commit messages or screenshots. This repository is public.
4. The commit message says what changed for the learner and why.

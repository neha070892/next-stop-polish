# Next Stop Polish

An interactive Polish course for English speakers, from the first sounds (A1) to exam level (B1). It runs in the browser, with no sign-up and nothing to install.

**Open it: <https://next-stop-polish.vercel.app>**

![The Today screen](docs/today.png)

## What's inside

- **68 topics** in a fixed route: 23 for A1, 22 for A2 and 23 for B1. Each one has a rule, a table, its own words, practice questions and a short test.
- **28 grammar lectures** on nouns and gender, the seven cases, adjectives, pronouns, verbs and sentences. Each one explains its subject in simple English, with tables, translated examples you can listen to and a practice round.
- **About 2,200 words and phrases** on spaced-repetition cards.
- **More than 1,300 questions**: choose the form, type the missing word, or drag words into order. After each answer you see the full sentence, its English meaning and a short reason.
- **A daily session** of 10, 20 or 30 minutes that mixes due words, new words, past mistakes and the current topic.
- **A mistake notebook.** A wrong answer comes back until you get it right on two different days. A right one rests for 3 days, then 7, 21 and 60.
- **Exam practice** in the style of the telc B1 exam and the Polish state B1 exam.
- **A day streak**, and a tram that moves along the route as you finish topics.

The page works on phones and laptops, in light and dark mode. You can type without a Polish keyboard: `dzien` is accepted for `dzień`, and the right spelling is shown.

## Run it on your computer

There is no build step and there are no dependencies. Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy it

It is a static site, so any static host works. On [Vercel](https://vercel.com/new), import this repository, keep the framework preset as "Other", leave the build command empty and deploy. Every push to `main` then updates the site.

## Your progress

Progress is saved in your browser and is not sent anywhere. To take it to another browser or device, open **Move progress** at the bottom of the page, copy the code and paste it on the same screen in the other place. The two are combined, so nothing is lost.

## What needs Claude

The app was first built as a Claude artifact, and three things work only there: the role-play conversations in **Talk**, the corrections of your exam writing, and saving progress to an account. Everything else works on any host.

Audio uses the Polish voice on your device. Microsoft Edge usually has one built in. If the browser has no Polish voice, the speaker buttons are hidden.

## Files

| File | What it holds |
| --- | --- |
| `index.html`, `app.css`, `app.js` | The page, its styles and all of its logic |
| `content-a1.js`, `content-a1b.js` | A1 topics |
| `content-a2.js`, `content-a2b.js` | A2 topics |
| `content-b1.js` | B1 topics |
| `content-life.js` | Extra everyday sentences for the A1 and A2 topics |
| `content-test.js` | Questions kept only for the topic tests |
| `lectures.js` | Grammar lectures |
| `exam.js`, `state.js` | Practice tasks for the two exams |
| `talk.js` | Role-play situations |
| `syn.js` | Words too close in meaning to be offered as wrong answers |
| `alias.js` | Ids of reworded questions, so saved progress still fits |
| `tools/check.js` | Checks the questions for mistakes: `node tools/check.js` |

If you want to change something, start with [AGENTS.md](AGENTS.md). It explains how the code, the questions and the saved progress work. Coding assistants read it too.

### Adding a question

Each question is one line, with its parts separated by `|`:

```
kind|question|answer|why|wrong forms|English meaning
```

- `c`: choose. The options are separated by `;`, with the right one first.
- `t`: type the missing word. Put `___` where it goes. Give three wrong forms, separated by `;`.
- `o`: put the words in order. The question is the English sentence, and the answer is the Polish one.

A question's id comes from its text and answer. If you reword one, add its old and new id to `alias.js`, otherwise its saved progress is lost.

## Good to know

- The exam tasks are original practice material. They are not official papers, and this project is not connected with telc or the Polish state certification body.
- The Polish has not been reviewed by a teacher. If you find a mistake, please open an issue.
- Part of the synonym list in `syn.js` was drawn from [WordNet 3.1](https://wordnet.princeton.edu/), © Princeton University.

## License

[MIT](LICENSE)

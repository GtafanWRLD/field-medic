# Field Medic

A study site for pharmacology, pathology and microbiology lectures: notes, flashcards, quizzes, drills, matching, written answers and timed mock exams.

Live: https://gtafanwrld.github.io/field-medic/

## How it is built

Plain HTML, CSS and JavaScript. `node build.js` turns `src/` into `docs/`, which GitHub Pages serves.

```
node build.js    build docs/
node check.js    check the content, and that nothing private is in the repo
node test.js     check how the answer marker adds up scores
node serve.js    preview at http://localhost:4319/field-medic/
```

- `src/content/` has one file per lecture, `src/papers/` one per timed exam. A lecture shows as "Not written yet" until its file exists.
- `src/app.js` is the site, `src/sync.js` sign-in and progress sync, `src/tutor.js` the answer marker and voice typing.
- `firestore.rules` lets each person read and write only their own progress. Publish changes to it in the Firebase console.
- `site-config.json` holds the Firebase web config and the reCAPTCHA site key. Both are public identifiers that every visitor's browser receives. There is no Gemini key in this repo. `"tutor": true` switches the answer marker and voice typing on, `false` leaves them out.

## Progress

Progress saves in the browser first (keys start with `fieldmedic-v1`), so the site works signed out and offline. After sign-in it is merged with the copy in the account: best scores only go up, study days are combined, and otherwise the newest change wins.

# Prep with Abduaziz

SAT and IELTS preparation website: course information, online applications, and a student area with lessons, practice tests, full-length mock tests, homework, vocabulary, and progress tracking.

The site is `index.html` plus a few data files (`premium-mock-*.js`, `cambridge-vocab.js`) and needs no server. It is hosted with GitHub Pages.

## Updating the site

Replace `index.html` in this repository with the new version. GitHub Pages republishes it within a minute or two.

## SAT and IELTS tracks

Every visit starts with the welcome screen, which ends with the question "What are you focused on right now?" and two buttons, IELTS and SAT. The choice is remembered in the browser and can be changed any time with the SAT | IELTS switch in the top bar.

- **SAT track:** the SAT homepage, lessons, practice tests, mock tests, homework, SAT Intro vocabulary and the SAT dashboard.
- **IELTS track:** the IELTS homepage, Cambridge Vocabulary and the IELTS dashboard.

In the code, anything marked `data-only="sat"` or `data-only="ielts"` shows only on that track.

## Vocabulary

The Vocabulary page has two word sets:

- **SAT Intro**: the 40 words in the `VOCAB` list inside `index.html`.
- **Cambridge Vocabulary**: about 4,300 words from the Cambridge IELTS 8–16 reading passages (IELTS 15 covers Test 1 only), grouped by book, test and passage. They live in `cambridge-vocab.js`, which loads only when a student opens that set.

Both sets have flashcards, a meaning quiz, fill in the blank, synonyms and antonyms, words in context, spelling, a matching game and a word list.

## CDI Materials (IELTS track)

Computer-delivered IELTS practice tests, at `#s-cdi`. Test content lives in `cdi-tests.js` (questions, answer key, audioscript) and the audio in `cdi/`. The test screen plays each part's recording once, moves to the next part automatically, then gives a 2-minute final check and submits. Answers are marked instantly, converted to a band with the instructor's chart (`CDI_BANDS` in `index.html`), and the analysis shows where each answer is spoken in the audioscript.

- Listening Test 1 and Listening Test 2.
- Reading Test 1 (Academic): 60-minute timer with a 5-minute reminder and automatic submission. Wrong answers get a short explanation (`explain` in `cdi-tests.js`) and the evidence is highlighted in the passage.

# Prep with Abduaziz

SAT and IELTS preparation website: course information, online applications, and a student area with lessons, practice tests, full-length mock tests, homework, vocabulary, and progress tracking.

The site is `index.html` plus a few data files (`premium-mock-*.js`, `cambridge-vocab.js`) and needs no server. It is hosted with GitHub Pages.

## Updating the site

Replace `index.html` in this repository with the new version. GitHub Pages republishes it within a minute or two.

## Vocabulary

The Vocabulary page has two word sets:

- **SAT Intro**: the 40 words in the `VOCAB` list inside `index.html`.
- **Cambridge Vocabulary**: about 4,300 words from the Cambridge IELTS 8–16 reading passages (IELTS 15 covers Test 1 only), grouped by book, test and passage. They live in `cambridge-vocab.js`, which loads only when a student opens that set.

Both sets have flashcards, a meaning quiz, fill in the blank, synonyms and antonyms, words in context, spelling, a matching game and a word list.

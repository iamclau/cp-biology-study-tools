# CP Biology Study Tools

Online test-prep tools for my high school CP Biology class. Students choose the topic they know least, review that topic's lecture slides, then answer multiple-choice and click-and-type labeling questions with instant feedback.

**Live site:** https://iamclau.github.io/cp-biology-study-tools/

## Units

| Unit | Topic | Topics | Questions | Link |
|---|---|---|---|---|
| Unit 1 | Nature of Science | 9 | 102 | [Open](https://iamclau.github.io/cp-biology-study-tools/unit-1/) |
| Unit 2 | Classification of Life | 8 | 96 | [Open](https://iamclau.github.io/cp-biology-study-tools/unit-2/) |
| Unit 3 | Evolution | 8 | 126 | [Open](https://iamclau.github.io/cp-biology-study-tools/unit-3/) |
| Unit 4 Part 1 | Energy & Ecology | 11 | 146 | [Open](https://iamclau.github.io/cp-biology-study-tools/unit-4-part-1/) |
| Unit 4 Part 2 | Communities, Biomes & Populations | 10 | 151 | [Open](https://iamclau.github.io/cp-biology-study-tools/unit-4-part-2/) |
| Semester 1 Final | Units 1–4, grouped by unit | 40 | 214 | [Open](https://iamclau.github.io/cp-biology-study-tools/semester-1-final/) |
| Final Review Game | Quiz-show board for class review (teams on whiteboards) | 6 categories | 210 clues | [Open](https://iamclau.github.io/cp-biology-study-tools/final-review-game/) |

## Why I built it

Students study best when they start with what they don't know. Each tool asks "Which topic do you know the LEAST about?" and sends them straight to the slides and questions for that topic. Questions come from each unit's study guide and the unit exam material, reworded so they are not identical to the test.

## Features

- Topic picker with each student's best score saved in their browser
- Slide review for each topic, with a "Show slide" link on every question
- Multiple-choice questions with one-line explanations
- Click-and-type labeling questions (cycles, energy pyramids, succession, biomes, population math) that accept misspellings
- Results page with "Retry missed"
- Direct links to a topic (for example `unit-4-part-2/#biomes`) to post in Schoology
- Works on phones and Chromebooks; no login, no data collected

## How it works

Each unit folder is a static page:

| File | What it holds |
|---|---|
| `index.html` | The engine: topic grid, slide viewer, questions, grading, results |
| `data.js`, `data2.js` | The topics and questions for that unit |
| `slides/` | Lecture slide images |
| `diagrams/` | Diagrams drawn for the labeling questions |

Typed answers are graded by matching to the closest accepted answer (small spelling mistakes are allowed, but similar terms such as nitrification and denitrification are never confused). Number answers ignore commas and units.

## Run it

Open `index.html` in any browser, or use the live site.

## Privacy

This repository contains course materials only — no student names, IDs, grades or work. The tools store nothing except a student's own best scores in their own browser. `.gitignore` blocks common student-data files (scans, spreadsheets, documents) as an extra safeguard.

## How I built it

I designed the tools, chose the topics, and checked all of the science and every question. Claude (Anthropic's AI) wrote most of the code and drafted questions from my study guides and slides for me to review.

## Related

- [Electron Configuration Explorer](https://github.com/iamclau/electron-config-explorer)
- [VSEPR Shape Explorer](https://github.com/iamclau/vsepr-visualization-tool)

## License

Code: MIT (see `LICENSE`). Slide images remain the property of their original sources (some from OpenStax Biology 2e, CC BY 4.0) and are included for classroom use.

**Author:** Ian McLauchlan

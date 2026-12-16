---
title: "Data, Information or Knowledge Sorter"
description: "Sort nine statements into data, information or knowledge by asking what context each has and whether it tells you why or what to do."
image: sims/data-information-knowledge-sorter/data-information-knowledge-sorter.png
og:image: sims/data-information-knowledge-sorter/data-information-knowledge-sorter.png
twitter:image: sims/data-information-knowledge-sorter/data-information-knowledge-sorter.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Understand
---

# Data, Information or Knowledge Sorter

<iframe src="main.html" height="616px" width="100%" scrolling="no"></iframe>

[Run the Data, Information or Knowledge Sorter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 1: Foundations of Personal Knowledge Management](../../chapters/01-foundations-of-pkm/index.md){ .md-button }

To edit the sketch, paste the contents of `data-information-knowledge-sorter.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/data-information-knowledge-sorter/main.html"
        height="616px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

The difference between data, information and knowledge is easy to recite and harder to apply. This MicroSim shows nine short statements, one at a time, in a shuffled order. You place each one in one of three bins.

| Level | What it looks like |
|---|---|
| Data | Symbols with no context: a number, a date or a word with no subject, unit or time. |
| Information | Data in context. It says what happened or what is, but not what follows from it. |
| Knowledge | Connected information that explains, or that you use to decide or act. |

Two traps are built in. A full sentence is not automatically knowledge, and a number is not automatically data once a subject, unit and time are attached to it.

### Controls

- **Data:** Information and Knowledge buttons
- **Next:** moves to the next statement.
- **Play again:** starts a new round in a new order. On the results screen

### Good to Know

- Only your first placement of each statement in the first round counts toward mastery (7 of 9). Later rounds are practice.
- The statements are illustrative examples written for Chapter 1.
- Nothing moves until you choose a bin, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **classify** nine statements as data, information or knowledge, getting at least seven correct on the first attempt. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- The definitions of data, information and knowledge from Chapter 1.

### Activities

1. **Predict (2 min).** Before you start, say which level "17.5" belongs to and what you would have to add to make it information.
2. **Sort (5 min).** Place all nine statements and read each reason.
3. **Upgrade (3 min).** Pick one Data statement and rewrite it twice: once as information and once as knowledge.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. "The backup finished at 02:14 last night." Which level? *(Information. It has a subject and a time, but says nothing about what follows.)*
2. "42" Which level? *(Data. Nothing says what it counts.)*
3. Why is "Export before renaming folders, because the old tool breaks links" knowledge? *(It connects an action to a cause and a consequence, so you can act on it.)*
4. Is every full sentence knowledge? *(No. A sentence that only reports a fact is information.)*

### Connection to the Chapter

[Chapter 1](../../chapters/01-foundations-of-pkm/index.md) uses these three levels to explain why a personal knowledge system keeps notes, not just files: a note earns its place when it adds the context or the connection that turns data into something you can act on.

## References

1. [DIKW pyramid](https://en.wikipedia.org/wiki/DIKW_pyramid). Wikipedia. The data, information, knowledge and wisdom hierarchy and its critics.
2. [Knowledge management](https://en.wikipedia.org/wiki/Knowledge_management). Wikipedia. How organizations capture and use knowledge.
3. [Personal knowledge management](https://en.wikipedia.org/wiki/Personal_knowledge_management). Wikipedia. The individual practice this book builds on.

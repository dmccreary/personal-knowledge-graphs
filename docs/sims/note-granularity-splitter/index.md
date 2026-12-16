---
title: "Note Granularity Splitter"
description: "Apply the one-idea-per-note rule by splitting a mixed meeting note of seven sentences into atomic notes."
image: sims/note-granularity-splitter/note-granularity-splitter.png
og:image: sims/note-granularity-splitter/note-granularity-splitter.png
twitter:image: sims/note-granularity-splitter/note-granularity-splitter.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Apply
---

# Note Granularity Splitter

<iframe src="main.html" height="764px" width="100%" scrolling="no"></iframe>

[Run the Note Granularity Splitter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 2: Note-Taking Methods and Linked Notes](../../chapters/02-note-taking-methods/index.md){ .md-button }

To edit the sketch, paste the contents of `note-granularity-splitter.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/note-granularity-splitter/main.html"
        height="764px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A single meeting often produces several ideas, and a note that holds them all is hard to link and hard to find again. This MicroSim gives you a short, synthetic meeting note of seven sentences. Every sentence starts in **Note 1**. Your task is to move sentences into numbered notes so that each note holds exactly one idea.

The names of the notes do not matter. Only which sentences share a note is scored. Two sentences belong together when one explains, supports or follows from the other. A useful test is the title: if the best title for a note needs the word "and", the note probably holds two ideas.

You have two submissions. After the first, sentences that are grouped wrongly are marked with ✗ and you get a hint. After a correct grouping, or after the second submission, the reference grouping appears with a suggested title for each note.

### Controls

- **Note menu (one per sentence):** puts that sentence into Note 1 to Note 7. Up to seven notes are allowed.
- **Submit grouping:** checks which sentences share a note. Two submissions.
- **Reset:** puts all seven sentences back in Note 1 and restores both submissions.

### Good to Know

- Mastery is a fully correct grouping within two submissions.
- Hints: too few notes means one note still holds two ideas; too many notes means you split sentences that explain each other.
- The meeting note is synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **apply** the one-idea-per-note rule to group the sentences of a mixed meeting note into atomic notes that match the reference grouping. (Bloom level: Apply.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Note granularity and atomic notes, from Chapter 2.

### Activities

1. **Read (2 min).** Read the seven sentences and count the ideas before you touch a menu.
2. **Split (3 min).** Use the menus to give each idea its own note, then submit.
3. **Revise (2 min).** Read the hint and fix the sentences marked ✗, then submit again.
4. **Title (3 min).** Compare with the reference. Write a title for each of your notes and check that none needs "and".

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why does sentence 7 belong with sentences 1 and 2? *(It adds a reason to the vendor decision.)*
2. Why are sentences 3 to 5 one note rather than three? *(They form one argument: the build is slow, here is why, here is what to try.)*
3. A classmate puts every sentence in its own note. What is lost? *(The links between a claim and its reasons, so each note no longer stands on its own.)*

### Connection to the Chapter

[Chapter 2](../../chapters/02-note-taking-methods/index.md) introduces atomic notes. An atomic note holds exactly one idea, which makes it easy to link and to reuse in later writing.

## References

1. [Zettelkasten](https://en.wikipedia.org/wiki/Zettelkasten). Wikipedia. The slip-box method that popularized one idea per note.
2. [Note-taking](https://en.wikipedia.org/wiki/Note-taking). Wikipedia. Methods for recording and organizing ideas.
3. [Personal knowledge management](https://en.wikipedia.org/wiki/Personal_knowledge_management). Wikipedia. Background on how individuals organize what they know.

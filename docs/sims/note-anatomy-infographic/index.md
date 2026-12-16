---
title: "Note Anatomy Infographic"
description: "Explain what the title, body, source and connections of a note each contribute, by predicting what is lost when each part is removed."
image: sims/note-anatomy-infographic/note-anatomy-infographic.png
og:image: sims/note-anatomy-infographic/note-anatomy-infographic.png
twitter:image: sims/note-anatomy-infographic/note-anatomy-infographic.png
social:
   cards: false
status: built
library: html
bloom_level: Understand
---

# Note Anatomy Infographic

<iframe src="main.html" height="504px" width="100%" scrolling="no"></iframe>

[Run the Note Anatomy Infographic MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 1: Foundations of Personal Knowledge Management](../../chapters/01-foundations-of-pkm/index.md){ .md-button }

This MicroSim is plain HTML and JavaScript with no library. The sample note, the four consequences and the reasons are in the data at the top of `note-anatomy-infographic.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/note-anatomy-infographic/main.html"
        height="504px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A useful note usually has four parts: a **title**, a **body**, a **source** and **connections** to other notes. It is tempting to think that all of a note's value is in its body text. This MicroSim tests that idea by taking each part away and asking what you would lose.

The sample note is the illustrative example from Chapter 1:

| Part | Value |
|---|---|
| Title | Reporting queries lock the orders table |
| Body | Nightly report takes a table lock at 02:00; order API times out. |
| Source | Incident review, 9 June |
| Connections | Order API; Reporting job |

Start by clicking any part to read what it does. Then start the removals. The parts are removed in the order above, one at a time. For each removal you pick one of the same four consequences before the answer is shown, and the note is restored before the next removal.

### Controls

- **Note parts:** click a part to read what it does. Available before the removals and after the score.
- **Start the removals:** removes the title first and shows the four consequences.
- **Consequence buttons:** pick what you lose when the part is gone. One attempt each.
- **Next removal and See my score:** restore the note and move on.
- **Reset:** restores the note and clears your answers.

### Good to Know

- Mastery is 3 of 4 correct.
- The four consequences are the same for every removal, so each one is the right answer exactly once.
- The sample note is illustrative. Nothing changes until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **explain** what each of the four parts of a note contributes to finding and understanding it later, by predicting what is lost when a part is removed. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Note, title, body, source, connection and retrieval of a note, from the section "Notes and Note-Taking" in Chapter 1.

### Activities

1. **Predict (1 min).** Before you click anything, answer the question "Which part would you miss most?"
2. **Explore (2 min).** Click each part and read what it does.
3. **Remove (4 min).** Work through the four removals. Say the consequence aloud before you click it.
4. **Apply (3 min).** Open one of your own notes. Which of the four parts is missing, and what will that cost you a month from now?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A note has a body and a source but no title. What happens when it appears in a list of search results? *(You cannot recognize it without opening it.)*
2. Why does a source matter if the body is already correct? *(It lets you go back to the evidence and check the claim.)*
3. You are reading the note about the Order API. How could you arrive at this note? *(Only through a connection; links are a route back.)*

### Connection to the Chapter

[Chapter 1](../../chapters/01-foundations-of-pkm/index.md) introduces notes and note-taking. A useful note usually has a title, a body, a source and connections, and each part supports finding or understanding the note later.

## References

1. [Note-taking](https://en.wikipedia.org/wiki/Note-taking). Wikipedia. Methods for recording information for later use.
2. [Personal knowledge management](https://en.wikipedia.org/wiki/Personal_knowledge_management). Wikipedia. How individuals collect, organize and retrieve what they know.
3. [Provenance](https://en.wikipedia.org/wiki/Provenance). Wikipedia. Why recording where information came from matters.

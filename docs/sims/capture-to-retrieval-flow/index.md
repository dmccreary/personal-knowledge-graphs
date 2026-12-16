---
title: "Capture to Retrieval Flow"
description: "Examine the five-step path of a note from capture to use, and trace three retrieval failures back to the step that caused them."
image: sims/capture-to-retrieval-flow/capture-to-retrieval-flow.png
og:image: sims/capture-to-retrieval-flow/capture-to-retrieval-flow.png
twitter:image: sims/capture-to-retrieval-flow/capture-to-retrieval-flow.png
social:
   cards: false
status: built
library: Mermaid
bloom_level: Analyze
---

# Capture to Retrieval Flow

<iframe src="main.html" height="664px" width="100%" scrolling="no"></iframe>

[Run the Capture to Retrieval Flow MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 1: Foundations of Personal Knowledge Management](../../chapters/01-foundations-of-pkm/index.md){ .md-button }

The learning content is in the data at the top of `capture-to-retrieval-flow.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/capture-to-retrieval-flow/main.html"
        height="664px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Personal knowledge management can be drawn as a cycle of five steps. A note is **captured**, **organized**, **connected** to other notes, **retrieved** when it is needed, and **used** to make something, which creates new material to capture.

Most people notice a problem only at the moment of searching: the note they want will not come back. This MicroSim asks you to look further back. First click each step to read what it does. Then read three retrieval failures and click the step where each one was really caused.

### Controls

- **Steps:** click a step to reveal what it does. During the failures
- **Start the failures:** begins the three failures.
- **Next failure and See my score:** move on after each answer.
- **Reset:** hides the step descriptions and starts again.

### Good to Know

- Mastery is 3 of 3.
- The causing step turns green; a wrong pick turns red.
- The failures are illustrative. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **examine** the path of one note from capture to use and identify which earlier step caused a given retrieval failure, for three failures. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Capture, organize, connect, retrieve and use, from the sections "Personal Knowledge Management" and "Retrieval" in Chapter 1.

### Activities

1. **Predict (1 min).** Where do lost notes get lost? Name a step before you click anything.
2. **Explore (2 min).** Click all five steps and read what each does.
3. **Diagnose (4 min).** For each failure, ask: what should have happened earlier so this search would succeed?
4. **Reflect (3 min).** Think of the last note you could not find. Which step failed?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. The idea from the hallway chat is nowhere. Which step failed? *(Capture: it was never recorded.)*
2. Why is "untitled 31" an organize failure rather than a search failure? *(The note has no usable place or label, so no search or browse can surface it.)*
3. A search for the vendor name finds nothing, and no related note points to it. Why is that a connect failure? *(No link led to it from what you did remember.)*

### Connection to the Chapter

[Chapter 1](../../chapters/01-foundations-of-pkm/index.md) introduces personal knowledge management as a cycle of capture, organize, connect, retrieve and use.

## References

1. [Personal knowledge management](https://en.wikipedia.org/wiki/Personal_knowledge_management). Wikipedia. The practices individuals use to gather, organize and use what they know.
2. [Information retrieval](https://en.wikipedia.org/wiki/Information_retrieval). Wikipedia. Finding stored information when it is needed.
3. [Mermaid documentation](https://mermaid.js.org/). Mermaid. The library used to draw the cycle.

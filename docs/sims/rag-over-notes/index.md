---
title: "Retrieval Augmented Generation Over Notes"
description: "Examine three cited answers produced by retrieval over five notes, and locate whether each one failed at retrieval or at generation."
image: sims/rag-over-notes/rag-over-notes.png
og:image: sims/rag-over-notes/rag-over-notes.png
twitter:image: sims/rag-over-notes/rag-over-notes.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Analyze
---

# Retrieval Augmented Generation Over Notes

<iframe src="main.html" height="776px" width="100%" scrolling="no"></iframe>

[Run the Retrieval Augmented Generation Over Notes MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 12: Language Models, AI Assistants, Agents and MCP](../../chapters/12-llms-agents-mcp/index.md){ .md-button }

To edit the sketch, paste the contents of `rag-over-notes.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/rag-over-notes/main.html"
        height="776px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Retrieval-augmented generation answers a question in two steps. **Retrieval** scores every note for similarity to the question and passes the top *k* notes to the model. **Generation** writes an answer from those notes, with citations.

This MicroSim uses five synthetic notes and three questions. For each question you see the similarity scores, which notes were retrieved, and the answer the model wrote. Every answer is wrong. Your job is to say where it went wrong:

| Diagnosis | What you see |
|---|---|
| Retrieval failed | The note that answers the question was not retrieved. |
| Generation failed | The right note was retrieved, but the answer misreads it or cites the wrong one. |

The slider changes *k*, the number of notes retrieved, from 1 to 5. In case 1, raising *k* to 3 brings in the note that answers the question. Ties go to the lower note number.

### Controls

- **Retrieval failed and Generation failed buttons:** your diagnosis. The choice is final.
- **Retrieve top k slider:** changes how many notes are retrieved
- **Next:** moves to the next case.
- **Play again:** starts a new round.

### Good to Know

- Only your first diagnosis of each case in the first round counts toward mastery (3 of 3).
- The notes, scores and answers are synthetic. The scores are fixed so the cases behave the same every time.
- Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **examine** a retrieval-augmented answer over five notes and locate whether each of three flawed answers failed at retrieval or at generation. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Embedding, semantic search, retrieval-augmented generation, grounding and hallucination, from Chapter 12.

### Activities

1. **Predict (2 min).** An answer cites a note. Does the citation prove the answer is supported? Decide before you start.
2. **Diagnose (6 min).** Diagnose all three cases. For each, name the note that should have been used.
3. **Test (5 min).** In case 1, find the smallest *k* that retrieves N1. What does a larger *k* cost?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. The right note scored 0.40 and the top two scored 0.70 and 0.65. The answer is wrong. *(Retrieval failed.)*
2. The right note was retrieved and cited, but the answer reverses what it says. *(Generation failed.)*
3. Does a citation prove support? *(No. Check that the cited note says what the answer says.)*
4. Why might a system not simply retrieve every note? *(Cost, context length and distraction from irrelevant notes.)*

### Connection to the Chapter

[Chapter 12](../../chapters/12-llms-agents-mcp/index.md) explains retrieval-augmented generation over notes. Locating a failure tells you what to fix: the index, the scores and *k* for retrieval failures, and the prompt or model for generation failures.

## References

1. [Retrieval-augmented generation](https://en.wikipedia.org/wiki/Retrieval-augmented_generation). Wikipedia. Retrieval combined with a language model.
2. [Semantic search](https://en.wikipedia.org/wiki/Semantic_search). Wikipedia. Search by meaning rather than exact words.
3. [Hallucination (artificial intelligence)](https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)). Wikipedia. Confident output not supported by the source.

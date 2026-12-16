---
title: "Typed versus Untyped Links"
description: "Differentiate questions that untyped links can answer from questions that need typed links, for six questions about one small graph."
image: sims/typed-versus-untyped-links/typed-versus-untyped-links.png
og:image: sims/typed-versus-untyped-links/typed-versus-untyped-links.png
twitter:image: sims/typed-versus-untyped-links/typed-versus-untyped-links.png
social:
   cards: false
status: built
library: vis-network
bloom_level: Analyze
---

# Typed versus Untyped Links

<iframe src="main.html" height="774px" width="100%" scrolling="no"></iframe>

[Run the Typed versus Untyped Links MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 4: Knowledge Graphs and Knowledge Representation](../../chapters/04-knowledge-graphs/index.md){ .md-button }

The learning content is in the data at the top of `typed-versus-untyped-links.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/typed-versus-untyped-links/main.html"
        height="774px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

An **untyped link** records only that two notes are connected. A **typed link** also records what kind of connection it is. This MicroSim shows one small, synthetic vendor assessment in both forms.

| Form | What every edge says |
|---|---|
| Untyped | links to |
| Typed | meets, fails, assessed or recommended |

The vertex colors show entity types (Vendor, Requirement, Person) in both views, so only the edges change. For each of six questions, predict whether **untyped is enough** or the question **needs types**. Then the graph is queried: the answer the current view can give is shown, and the edges it uses are highlighted. After predicting, switch views to see how the answer changes.

### Controls

- **Untyped is enough / Needs types:** your prediction for the current question. One prediction each.
- **Show the typed view / Show the untyped view:** switches the edge labels after you predict. The answer panel updates to the view you are looking at.
- **Next question:** moves on. After question 6 it shows your score.
- **Reset:** returns to question 1 in the untyped view.
- **Navigation buttons:** pan and zoom the graph. Scrolling the page never zooms it.

### Good to Know

- Mastery is 5 of 6.
- Typed answers: question 2, Vendor B; question 4, Vendor A; question 6, Vendor A.
- The assessment is synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **differentiate** questions that untyped links can answer from questions that require typed links, for six questions about one small graph. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

12 minutes

### Prerequisites

- Typed link, untyped link, entity type and edge label, from Chapter 4 and Chapter 3.

### Activities

1. **Predict (6 min).** For each question ask: does it care what kind of connection it is? Predict, then read the answer.
2. **Switch views (3 min).** After each prediction, switch views. When do the two answers match?
3. **Write (3 min).** Write one new question that untyped links can answer and one that needs types, for this graph.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why can the untyped view say which vendors are connected to EU residency but not which fail it? *(Meets and fails both appear as "links to".)*
2. A note says "Sam recommended [[Vendor A]]". Can software tell this from "Sam assessed [[Vendor B]]" without types? *(No; the surrounding sentence is not part of the link.)*
3. Do you need types for every question? *(No; questions about whether things are connected need only untyped links.)*

### Connection to the Chapter

[Chapter 4](../../chapters/04-knowledge-graphs/index.md) contrasts untyped links in note tools with the typed edges of a knowledge graph, and shows which questions each can answer.

## References

1. [Knowledge graph](https://en.wikipedia.org/wiki/Knowledge_graph). Wikipedia. Graphs whose edges name the relationship between entities.
2. [Hyperlink](https://en.wikipedia.org/wiki/Hyperlink). Wikipedia. The untyped link that connects documents on the web.
3. [Semantic network](https://en.wikipedia.org/wiki/Semantic_network). Wikipedia. Networks of concepts joined by labeled relations.

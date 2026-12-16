---
title: "Linked Notes Graph Explorer"
description: "Examine a small vault graph to find its hub, its orphan, its connected components and the notes two links from a given note."
image: sims/linked-notes-graph-explorer/linked-notes-graph-explorer.png
og:image: sims/linked-notes-graph-explorer/linked-notes-graph-explorer.png
twitter:image: sims/linked-notes-graph-explorer/linked-notes-graph-explorer.png
social:
   cards: false
status: built
library: vis-network
bloom_level: Analyze
---

# Linked Notes Graph Explorer

<iframe src="main.html" height="760px" width="100%" scrolling="no"></iframe>

[Run the Linked Notes Graph Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 3: Graph Foundations for Linked Notes](../../chapters/03-graph-foundations/index.md){ .md-button }

The learning content is in the data at the top of `linked-notes-graph-explorer.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/linked-notes-graph-explorer/main.html"
        height="760px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A vault of linked notes is a graph: each note is a vertex and each link is an edge. This MicroSim shows a synthetic project vault of 12 notes and 12 directed links. The layout is deliberately misleading. **Recipe: dal** sits right next to **Project Atlas**, but no line connects them. Only the edges tell you how notes are related.

Click any note to list its links out and links in, and its degree. Then answer four questions:

1. Which note is the hub?
2. Which note is an orphan?
3. How many connected components are there?
4. Which notes are exactly two links from Sam, ignoring direction?

Degree counts links in both directions. Components and "links from" ignore direction. A question that asks for several notes is correct only when your selection matches exactly. After the four questions, you can remove Project Atlas and see how many components the vault falls into.

### Controls

- **Notes:** click a note to see its links and degree. During a question
- **Start the questions:** begins the four questions.
- **Components box:** the number you enter for question 3.
- **Submit answer and Next question:** check the current answer (two attempts each) and move on.
- **Remove Project Atlas:** after the questions
- **Reset:** starts again with the full graph.
- **Navigation buttons:** pan and zoom the graph. Scrolling the page never zooms it.

### Good to Know

- Mastery is 4 of 4 within two attempts each.
- A wrong answer to question 4 names any selected notes that are only one link from Sam.
- The vault is synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **examine** a small vault graph and correctly identify its hub, its orphan, its number of connected components and the neighbors two links from a given note. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Vertex, edge, neighbor, degree, orphan note, hub note and connected component, from Chapter 3.

### Activities

1. **Predict (1 min).** Which note would you read first to understand this project? Decide before you click.
2. **Explore (4 min).** Click at least five notes and read their links. Which notes have the most?
3. **Answer (6 min).** Answer the four questions from the edges, not from the layout.
4. **Remove the hub (4 min).** Remove Project Atlas. How many components now, and what does that say about the role of a hub note?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why is Recipe: dal an orphan even though it is drawn next to the hub? *(It has no edges; distance on the layout means nothing.)*
2. Why does direction not matter when counting components? *(A component is a group you can walk through along edges in any direction.)*
3. Why is Orders table two links from Sam? *(Sam owns Order API, and Order API reads Orders table: two edges, and no single edge connects them.)*
4. How many components are there without Project Atlas? *(Five.)*

### Connection to the Chapter

[Chapter 3](../../chapters/03-graph-foundations/index.md) defines vertices, edges, degree, orphan and hub notes and connected components, using a vault of linked notes as the running example.

## References

1. [Degree (graph theory)](https://en.wikipedia.org/wiki/Degree_(graph_theory)). Wikipedia. Counting the edges at a vertex.
2. [Component (graph theory)](https://en.wikipedia.org/wiki/Component_(graph_theory)). Wikipedia. Connected components and how to find them.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/). vis.js. The library used to draw this graph.

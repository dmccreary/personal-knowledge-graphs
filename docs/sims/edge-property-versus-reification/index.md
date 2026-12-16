---
title: "Edge Property Versus Reification"
description: "Predict how many RDF triples and how many property-graph edges are needed as facts are added about one link, and compare the two models."
image: sims/edge-property-versus-reification/edge-property-versus-reification.png
og:image: sims/edge-property-versus-reification/edge-property-versus-reification.png
twitter:image: sims/edge-property-versus-reification/edge-property-versus-reification.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Understand
---

# Edge Property Versus Reification

<iframe src="main.html" height="684px" width="100%" scrolling="no"></iframe>

[Run the Edge Property Versus Reification MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../../chapters/05-property-graphs-queries/index.md){ .md-button }

To edit the sketch, paste the contents of `edge-property-versus-reification.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/edge-property-versus-reification/main.html"
        height="684px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Suppose a decision record says D12 supersedes D7, and you want to record facts *about that link*: when it was recorded, in which meeting, and with what confidence. RDF and a labeled property graph handle this very differently.

- In **RDF**, a triple cannot carry facts of its own. With classic reification you describe the triple as a statement node, `_:s`, using four triples (type, subject, predicate and object), and then attach each fact to `_:s`.
- In a **labeled property graph**, the edge itself holds properties, so each fact is one more property on the same edge.

The facts are added one at a time. Before each one, predict the **total** number of triples and edges, then press **Add the fact and check**. The panels then list every triple and draw the edge with its properties. Creating the two vertices is not counted in either model.

### Controls

- **Triples and Edges menus:** your two predictions for the totals after the next fact is added.
- **Add the fact and check:** records the next fact and checks both predictions. Each prediction is checked once.
- **Next fact:** moves on to the next fact; after the third it shows your score.
- **Reset:** returns to the bare link with no facts and a score of zero.

### Good to Know

- Mastery is 5 of the 6 predictions (two for each of the three facts).
- Orange triples describe the statement; green triples and properties are the facts.
- The decision data are illustrative. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **compare** how many statements RDF reification and a labeled property graph need to record facts about one link, predicting both counts as facts are added. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Triple, reification and edge property, from Chapter 5.

### Activities

1. **Predict (2 min).** Before the first fact: does adding a date to an RDF statement take one more triple? Write down your guess.
2. **Step through (5 min).** Add the three facts, predicting both counts each time.
3. **Generalize (3 min).** Write the rule for the number of triples needed for *n* facts, and for edges.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. How many triples for five facts about one link? *(1 + 4 + 5 = 10.)*
2. How many edges for five facts in a property graph? *(One edge with five properties.)*
3. Why does the first fact cost RDF five triples and not one? *(Four triples first describe the statement so the fact has something to attach to.)*
4. Name one way RDF-star or named graphs change this. *(They let you annotate a triple without the four describing triples.)*

### Connection to the Chapter

[Chapter 5](../../chapters/05-property-graphs-queries/index.md) compares RDF and labeled property graphs. Facts about relationships are common in notes, such as who decided, when and with what confidence, which is one reason the book uses property graphs.

## References

1. [Reification (knowledge representation)](https://en.wikipedia.org/wiki/Reification_(knowledge_representation)). Wikipedia. Making a statement into something you can describe.
2. [Resource Description Framework](https://en.wikipedia.org/wiki/Resource_Description_Framework). Wikipedia. Subject, predicate and object triples.
3. [RDF 1.1 Semantics: reification vocabulary](https://www.w3.org/TR/rdf11-mt/#reification). W3C. The rdf:Statement, rdf:subject, rdf:predicate and rdf:object terms.

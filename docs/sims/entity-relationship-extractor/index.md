---
title: "Entity and Relationship Extractor"
description: "Label eight phrases from two meeting sentences as entity, relationship or attribute, and watch each one join a small graph."
image: sims/entity-relationship-extractor/entity-relationship-extractor.png
og:image: sims/entity-relationship-extractor/entity-relationship-extractor.png
twitter:image: sims/entity-relationship-extractor/entity-relationship-extractor.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Apply
---

# Entity and Relationship Extractor

<iframe src="main.html" height="646px" width="100%" scrolling="no"></iframe>

[Run the Entity and Relationship Extractor MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 3: Graph Foundations for Linked Notes](../../chapters/03-graph-foundations/index.md){ .md-button }

To edit the sketch, paste the contents of `entity-relationship-extractor.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/entity-relationship-extractor/main.html"
        height="646px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Turning notes into a graph starts with reading a sentence and deciding what each phrase becomes. This MicroSim takes two meeting sentences:

> Ana Silva manages the platform team, which was formed in 2025.
>
> The read replica copies the orders table nightly and runs in the Dublin region.

Eight phrases are offered in order. Label each one:

| Label | Becomes | Test |
|---|---|---|
| Entity | A vertex | A distinct thing you would keep a note about. |
| Relationship | An edge | It connects two entities. |
| Attribute | A property | A value that describes an entity or a relationship. |

Each answer adds the phrase to the graph beside the question, so you see the finished graph after the eighth phrase. "Dublin region" also accepts Entity: it is a value here, but it would become an entity if you started asking questions about regions.

### Controls

- **Entity:** Relationship and Attribute buttons
- **Next:** moves to the next phrase.
- **Play again:** starts a new round. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- Only your first answer to each phrase in the first round counts toward mastery (7 of 8).
- The orders table appears dashed as an implied entity, because "copies" names it without it being one of the eight phrases.
- The sentences are illustrative. Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **use** the entity, attribute and relationship distinctions to label each highlighted phrase in two meeting sentences correctly. (Bloom level: Apply.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Entity, relationship, attribute and entity type, from Chapter 3.

### Activities

1. **Predict (2 min).** In "Sam owns the order API", which word is the relationship?
2. **Label (5 min).** Label all eight phrases and watch the graph grow.
3. **Extend (5 min).** Write a third sentence from a meeting you attended, and label its phrases the same way.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. In "Priya reviewed the budget on Monday", label Priya, reviewed, budget and Monday. *(Entity, Relationship, Entity, Attribute.)*
2. Is every noun an entity? *(No. "2025" and "nightly" are values that describe something.)*
3. When would "Dublin region" become an entity? *(When you want to ask questions that start from regions, such as everything running in Dublin.)*
4. What does an attribute attach to? *(An entity or a relationship.)*

### Connection to the Chapter

[Chapter 3](../../chapters/03-graph-foundations/index.md) introduces entities and relationships as the parts of a graph. Labeling phrases by hand is the same step an extraction tool or an AI agent performs when it turns notes into a graph.

## References

1. [Entity–relationship model](https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model). Wikipedia. Entities, relationships and attributes in data modeling.
2. [Named-entity recognition](https://en.wikipedia.org/wiki/Named-entity_recognition). Wikipedia. Finding entities in text automatically.
3. [Relationship extraction](https://en.wikipedia.org/wiki/Relationship_extraction). Wikipedia. Finding relationships between entities in text.

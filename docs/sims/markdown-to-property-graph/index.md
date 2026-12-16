---
title: "Markdown to Property Graph"
description: "Apply a stated mapping to two Markdown notes, predict the vertices, edges and losses, then watch the graph build one rule at a time."
image: sims/markdown-to-property-graph/markdown-to-property-graph.png
og:image: sims/markdown-to-property-graph/markdown-to-property-graph.png
twitter:image: sims/markdown-to-property-graph/markdown-to-property-graph.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Apply
---

# Markdown to Property Graph

<iframe src="main.html" height="940px" width="100%" scrolling="no"></iframe>

[Run the Markdown to Property Graph MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 9: Importing, Exporting and Mapping Notes](../../chapters/09-import-export-mapping/index.md){ .md-button }

To edit the sketch, paste the contents of `markdown-to-property-graph.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/markdown-to-property-graph/main.html"
        height="940px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Moving notes from Markdown files into a property graph is a data mapping: a fixed set of rules that says what each part of a note becomes. This MicroSim gives you two synthetic notes and the mapping from this chapter:

1. One vertex per file.
2. Each link-valued property becomes an edge typed by the property name.
3. Each body wiki link becomes a LINKS_TO edge.
4. Links inside code are ignored.
5. Each unresolved link creates one placeholder vertex.

Other frontmatter properties stay on the vertex: `aliases` becomes a list property and `tier` a numeric property.

Before anything is converted, you predict three things: how many vertices the graph will have, how many edges, and which parts of the notes have no place in the graph. After you check, **Build** applies the rules one at a time. The words each rule uses are highlighted in the notes, and the rule itself is highlighted in the mapping.

### Controls

- **Vertices and Edges:** number boxes for your predicted counts.
- **Lost checkboxes:** tick each part you think the mapping loses - body prose
- **Check prediction:** scores all three parts. Two attempts.
- **Build and Next rule:** apply the mapping one rule at a time after your prediction is checked.
- **Reset:** clears your prediction and the graph.

### Good to Know

- Mastery is all three parts correct within two attempts.
- Hints: a wrong vertex count prompts "Count the unresolved links." and a wrong edge count prompts "Check the code span and each property."
- The notes are synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **apply** a stated mapping table to two Markdown notes and predict the number of vertices and edges and the losses that result. (Bloom level: Apply.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Data mapping, typed links, wiki links and placeholder vertices, from Chapter 9.

### Activities

1. **Read (3 min).** Read both notes and the five rules. Underline every `[[link]]` you see, including the one in code.
2. **Predict (4 min).** Apply the rules by hand. Enter both counts and tick what is lost, then check.
3. **Build (4 min).** Step through the rules. At each step, find the highlighted words in the notes and the new parts of the graph.
4. **Extend (4 min).** Suppose Orders table.md also said `owner: "[[Sam Rivera]]"`. How many vertices and edges now? *(Still 4 vertices; 4 edges, a new OWNER edge to the existing placeholder.)*

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why does the graph have four vertices from two files? *(The two unresolved links each create a placeholder.)*
2. Why is the link inside the code span not an edge? *(Code is literal text; rule 4 ignores it.)*
3. Where do aliases and tier go? *(They become properties on their vertices, a list and a number.)*
4. What is lost, and how could you keep it? *(The body prose; store it as a text property.)*

### Connection to the Chapter

[Chapter 9](../../chapters/09-import-export-mapping/index.md) defines the mapping from Markdown notes to a property graph, including placeholder vertices and the rule for links in code.

## References

1. [Graph database](https://en.wikipedia.org/wiki/Graph_database). Wikipedia. Vertices, edges and properties in labeled property graphs.
2. [Markdown](https://en.wikipedia.org/wiki/Markdown). Wikipedia. The plain-text format used for the notes, including code spans.
3. [Data mapping](https://en.wikipedia.org/wiki/Data_mapping). Wikipedia. Rules that connect the fields of one data model to another.

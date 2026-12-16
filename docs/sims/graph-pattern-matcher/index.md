---
title: "Graph Pattern Matcher"
description: "Use Cypher and GQL patterns to predict exactly which notes each of five queries returns from a seven-note vault."
image: sims/graph-pattern-matcher/graph-pattern-matcher.png
og:image: sims/graph-pattern-matcher/graph-pattern-matcher.png
twitter:image: sims/graph-pattern-matcher/graph-pattern-matcher.png
social:
   cards: false
status: built
library: vis-network
bloom_level: Apply
---

# Graph Pattern Matcher

<iframe src="main.html" height="816px" width="100%" scrolling="no"></iframe>

[Run the Graph Pattern Matcher MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../../chapters/05-property-graphs-queries/index.md){ .md-button }

The learning content is in the data at the top of `graph-pattern-matcher.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/graph-pattern-matcher/main.html"
        height="816px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A graph query describes a pattern, and the database returns every part of the graph that matches it. This MicroSim uses the seven-note vault from the "Cypher and GQL" section of Chapter 5: seven notes joined by seven directed `LINKS_TO` edges, plus one orphan.

For each of five queries, read the pattern and click the notes you think it returns. Then run the query. The matched paths turn green, the returned notes are outlined in green, and any extra notes you picked are outlined in red.

Three rules decide every answer:

- **Edges are directed.** `(a)-[:LINKS_TO]->(b)` follows the arrow from a to b. A pattern without an arrow, such as `(n)-[]-()`, matches either direction.
- **Path length is exact.** `*2` in Cypher and `{2}` in GQL mean exactly two links; `*1..2` and `{1,2}` mean one or two.
- **DISTINCT removes duplicates.** If two paths reach the same note, `RETURN DISTINCT` lists it once.

Queries 3 and 4 show the GQL form beside the Cypher form.

### Controls

- **Notes:** click a note to add it to your predicted result; click again to remove it.
- **Run the query:** highlights the matched paths and compares your selection with the result. One attempt per query.
- **Next query and See my score:** move on.
- **Reset:** returns to query 1.
- **Navigation buttons:** pan and zoom the graph. Scrolling the page never zooms it.

### Good to Know

- Mastery is 4 of 5. Order of the returned notes does not matter.
- A wrong answer lists the missing and the extra notes before the reason.
- The data are illustrative. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **use** a Cypher or GQL pattern to predict exactly which notes a query returns, for five queries over a seven-note vault. (Bloom level: Apply.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Labeled property graph, node label, relationship type, MATCH, RETURN and orphan note, from Chapter 5.

### Activities

1. **Read the vault (2 min).** Trace the seven edges. Which notes have no incoming links?
2. **Predict and run (8 min).** For each query, say the pattern aloud in words, pick the notes, then run it.
3. **Change one thing (5 min).** Write query 1 with the arrow reversed. What would it return? *(Nothing: no note links to Design review.)*

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why does query 2 return Incident 9 June and Design review but not Orders table? *(The arrow points at Order API; Orders table is on the outgoing side.)*
2. Why does query 3 return only Orders table? *(Exactly two links; notes one link away do not match.)*
3. How many paths match query 3, and how many rows come back? *(Two paths, one row, because of DISTINCT.)*
4. Why does query 5 find Recipe: dal? *(The undirected pattern matches any edge, and it has none.)*

### Connection to the Chapter

[Chapter 5](../../chapters/05-property-graphs-queries/index.md) introduces labeled property graphs and the Cypher and GQL query languages, using this seven-note vault.

## References

1. [Cypher (query language)](https://en.wikipedia.org/wiki/Cypher_(query_language)). Wikipedia. The pattern-matching language used in these queries.
2. [Graph Query Language](https://en.wikipedia.org/wiki/Graph_Query_Language). Wikipedia. GQL, the ISO standard query language for property graphs.
3. [Graph database](https://en.wikipedia.org/wiki/Graph_database). Wikipedia. How property graph databases store and query vertices and edges.

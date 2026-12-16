---
title: "Property Graphs, Cypher and GQL, and the Legacy Semantic Web"
description: "Labeled property graphs, graph pattern queries in Cypher and GQL, graph databases, RDF background and the reification problems"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:54:32"
version: 1.11
---

# Property Graphs, Cypher and GQL, and the Legacy Semantic Web

## Summary

This chapter teaches the labeled property graph, node labels and relationship types, and how to write simple graph patterns in Cypher and in GQL, the ISO standard graph query language. It then covers RDF, triples and the legacy Semantic Web stack briefly, and explains the reification problems that lead the course to use property graphs. After it, students can write and read simple pattern-matching queries over a small PKG.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Graph Traversal | 16 |
| Shortest Path | 1 |
| Graph Query | 14 |
| URI | 17 |
| Semantic Web | 3 |
| Legacy Semantic Web Stack | 1 |
| Linked Data | 1 |
| Namespace | 1 |
| Triple | 10 |
| Subject Predicate Object | 1 |
| RDF Graph | 6 |
| SKOS | 1 |
| Triple Store | 1 |
| Labeled Property Graph | 26 |
| Node Label | 6 |
| Relationship Type | 6 |
| Cypher | 7 |
| Graph Pattern Matching | 5 |
| GQL | 4 |
| Query Library | 2 |
| Graph Database | 3 |
| RDF Versus Property Graph | 2 |
| Reification | 2 |
| Reification Problems | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)

---

!!! mascot-welcome "Ask your graph a question"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? Until now you have answered that by tracing lines with your finger, which scales badly past about one finger. By the end of this chapter you will write short queries in Cypher and GQL that do the tracing for you.

This chapter has two halves. The first teaches the **labeled property graph** and how to query it, which is the approach this book uses. The second covers RDF and the Semantic Web briefly, so you can recognize them and understand why a different model was chosen.

## Traversal, Paths and Queries

**Graph traversal** is the act of moving through a graph from vertex to vertex along edges. When you click a link, then click a link on the page you reach, you are traversing. Software traverses the same way, only without getting distracted.

Two basic orders exist. A *breadth-first* traversal visits all neighbors of the start, then all their neighbors, spreading outward in rings. A *depth-first* traversal follows one chain as far as it goes before backing up. You rarely choose between them by hand, but the idea of rings explains what "everything within two links" means.

A **shortest path** is a path between two vertices that uses the fewest edges. It answers "how are these two connected?" There may be several shortest paths of the same length, and the shortest connection is not always the most meaningful one: two notes joined through a hub such as *Meeting notes* are two steps apart and may have nothing to do with each other.

A **graph query** is a request, written in a query language, that describes what you want from a graph and lets the software find it. The key shift from traversal is that you describe the *shape* of the answer and do not spell out the steps.

### Worked Example: Rings Around a Note

Start at a note called *Design review*, which links to *Read replica* and *Order API*. Both of those link to *Orders table*. A breadth-first traversal proceeds in rings:

| Ring | Notes reached | How |
|---|---|---|
| 0 | Design review | The start |
| 1 | Read replica, Order API | One link out |
| 2 | Orders table | One link from either note in ring 1 |

The traversal remembers which notes it has already visited, so *Orders table* is listed once although two links lead to it, and a cycle cannot trap it. A local graph view set to "depth 2" shows exactly these rings. Each ring usually holds many more notes than the one before, which is why a depth of 3 on a well-linked vault often shows most of it and explains little.

## The Labeled Property Graph

A **labeled property graph** (LPG) is a graph in which:

- each vertex can carry one or more **labels** and any number of properties
- each edge has a direction and a type, and can also carry any number of properties

A property is a key and a value, such as `since: 2025-03-01`. The important point is the second bullet. An edge is a full citizen: it can hold facts about itself.

A **node label** names the kind of vertex, such as `Note`, `Person` or `Decision`. It plays the role of the entity type from Chapter 3, and a vertex can have two labels, such as `Note` and `Person`. A **relationship type** names the kind of edge, such as `LINKS_TO`, `OWNS` or `SUPERSEDES`. By convention node labels are written in capitalized words and relationship types in capitals with underscores. Both Cypher and GQL mark them with a colon: `:Note`, `:LINKS_TO`.

A picture of one edge, written in the text notation the query languages use:

```text
(:Person {name: 'Sam Rivera'})
    -[:OWNS {since: '2025-03-01'}]->
(:System {name: 'Order API'})
```

Parentheses draw a vertex, square brackets draw an edge, the arrow shows direction and braces hold properties. Once you can read this line, you can read most graph queries, because a query is this same drawing with blanks in it.

## Cypher and GQL

**Cypher** is a graph query language that began with the Neo4j database and is supported by several other products. **GQL**, the Graph Query Language, is an international standard, ISO/IEC 39075, published in 2024. GQL adopts the pattern-drawing style of Cypher, so what you learn in one largely transfers to the other. Products differ in how much of GQL they implement, so test queries in the engine you use.

The examples use a small vault. Each note is a vertex labeled `Note`, and each wiki link is a `LINKS_TO` edge. First, the data. In GQL:

```text
INSERT (i:Note {title: 'Incident 9 June'}),
       (r:Note {title: 'Reporting job'}),
       (a:Note {title: 'Order API'}),
       (t:Note {title: 'Orders table'}),
       (p:Note {title: 'Read replica'}),
       (d:Note {title: 'Design review'}),
       (x:Note {title: 'Recipe: dal'}),
       (i)-[:LINKS_TO]->(r), (i)-[:LINKS_TO]->(a),
       (r)-[:LINKS_TO]->(t), (a)-[:LINKS_TO]->(t),
       (p)-[:LINKS_TO]->(t),
       (d)-[:LINKS_TO]->(p), (d)-[:LINKS_TO]->(a)
```

In Cypher the same statement begins with `CREATE` instead of `INSERT`. Cypher also offers `MERGE`, which creates a pattern only if it is not already there. That is useful when loading notes repeatedly.

## Graph Pattern Matching

**Graph pattern matching** means describing a small shape and asking the database for every place in the graph where that shape occurs. A `MATCH` clause draws the shape, names the parts you care about, and a `RETURN` clause says what to report. An optional `WHERE` clause filters.

**Question 1: What does a note link to?**

```cypher
MATCH (:Note {title: 'Incident 9 June'})-[:LINKS_TO]->(m:Note)
RETURN m.title
```

This reads: find a note with that title, follow one outgoing `LINKS_TO` edge to any note, call it `m`, and report its title. It returns *Reporting job* and *Order API*. The text is valid in both Cypher and GQL.

**Question 2: What links to a note?** Reverse the arrow. This is the backlinks list.

```cypher
MATCH (m:Note)-[:LINKS_TO]->(:Note {title: 'Orders table'})
RETURN m.title
```

It returns *Reporting job*, *Order API* and *Read replica*.

**Question 3: What is two links away?** Here the two languages write the repetition differently.

```cypher
// Cypher: variable-length syntax
MATCH (:Note {title: 'Incident 9 June'})-[:LINKS_TO*2]->(m:Note)
RETURN DISTINCT m.title
```

```text
// GQL: a quantifier after the edge pattern
MATCH (:Note {title: 'Incident 9 June'})-[:LINKS_TO]->{2}(m:Note)
RETURN DISTINCT m.title
```

Both return *Orders table*. Two different paths reach it, one through the reporting job and one through the order API, which is why `DISTINCT` is used to report it once. Recent Neo4j releases also accept the quantifier form.

**Question 4: Which notes are orphans?**

```cypher
MATCH (n:Note)
WHERE NOT EXISTS { (n)-[]-() }
RETURN n.title
```

It returns *Recipe: dal*. The pattern `(n)-[]-()` has no arrowhead, so it matches an edge in either direction.

**Question 5: How are two notes connected?**

```cypher
// Cypher
MATCH p = shortestPath(
  (:Note {title: 'Design review'})-[:LINKS_TO*]-(:Note {title: 'Reporting job'}))
RETURN p
```

```text
// GQL
MATCH p = ANY SHORTEST
  (:Note {title: 'Design review'})-[:LINKS_TO]-{1,}(:Note {title: 'Reporting job'})
RETURN p
```

The answer has three edges. In this small vault more than one path of that length exists, and *any* shortest path means the engine may return whichever it finds.

!!! mascot-tip "Draw it before you type it"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Say the question aloud, then sketch it with circles and arrows, then copy the sketch into parentheses and brackets. If the sketch needs two arrows meeting at one circle, your query needs the same variable name in both places.

#### Diagram: Graph Pattern Matcher

<iframe src="../../sims/graph-pattern-matcher/main.html" width="100%" height="816px"></iframe>

[Run Graph Pattern Matcher Fullscreen](../../sims/graph-pattern-matcher/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Graph Pattern Matcher</summary>
Type: microsim
**sim-id:** graph-pattern-matcher<br/>
**Library:** vis-network<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use a Cypher or GQL pattern to predict exactly which notes a query returns, for five queries over a seven-note vault.

**Prerequisites:** labeled property graph, node label, relationship type, MATCH, RETURN, orphan note (sections above).

**Template:** https://github.com/dmccreary/organizational-analytics/tree/main/docs/sims/cypher-query-visualizer

**Evidence of Mastery:** For each query the learner selects the returned notes before the query runs. An answer is correct when the selected set equals the result. Mastery is 4 of 5.

**Misconceptions:** (1) The arrow direction can be ignored. (2) A two-link pattern also returns notes one link away. (3) Each path produces a separate result even with DISTINCT.

**Instructional Rationale:** Predicting a result set forces the learner to execute the pattern mentally.

**Content:**

The vault is the one defined in "Cypher and GQL": seven notes and seven LINKS_TO edges.

| # | Query | Correct result | Why (shown as feedback) |
|---|---|---|---|
| 1 | MATCH (:Note {title: 'Design review'})-[:LINKS_TO]->(m) RETURN m.title | Read replica, Order API | One outgoing link each |
| 2 | MATCH (m)-[:LINKS_TO]->(:Note {title: 'Order API'}) RETURN m.title | Incident 9 June, Design review | The arrow points at Order API, so these are backlinks |
| 3 | MATCH (:Note {title: 'Design review'})-[:LINKS_TO*2]->(m) RETURN DISTINCT m.title | Orders table | Two paths reach it; DISTINCT reports it once |
| 4 | MATCH (:Note {title: 'Design review'})-[:LINKS_TO*1..2]->(m) RETURN DISTINCT m.title | Read replica, Order API, Orders table | Lengths one and two are both included |
| 5 | MATCH (n:Note) WHERE NOT EXISTS { (n)-[]-() } RETURN n.title | Recipe: dal | It has no edge in either direction |

For queries 3 and 4 the GQL form, with the quantifiers {2} and {1,2}, is shown beside the Cypher form.

**Provenance:** The vault and queries are from this chapter; the data are illustrative.

**Rules:** Edges are directed. An undirected pattern matches either direction. Order of returned notes does not matter.

**Learner Activity:**

1. The learner reads a query and selects the notes it will return.
2. The sim runs the query, highlighting each matched path.
3. The learner compares their selection with the highlighted result.

**Feedback:** One attempt per query. Correct: "Exact match" plus the reason. Incorrect: lists missing and extra notes, then the reason. Score "n of 5".

**Starting State:** The graph with query 1 and "Which notes come back?"

**Chapter Anchors:** Question 3 returns only Orders table; the orphan is Recipe: dal.
</details>

## Query Libraries and Graph Databases

A **query library** is a saved, named and commented collection of queries you reuse. Instead of remembering syntax, you keep a note with entries such as these:

| Name | Answers | Pattern in words |
|---|---|---|
| `backlinks` | What refers to this note? | Any note with a link into X |
| `two-hop` | What is related at one remove? | Exactly two links out from X |
| `orphans` | What have I written and lost? | Notes with no edges |
| `unowned-systems` | Which systems have no owner? | System with no incoming OWNS |

Write the question the query answers above each entry. In six months the question is what you will remember.

A **graph database** is a database that stores vertices and edges directly and is designed to follow relationships quickly. In a relational database, following a chain of relationships means joining tables once per step, and the query grows with the chain. In a graph database each vertex keeps track of its own edges, so a step is a local operation and the pattern syntax states the chain directly. A PKG does not require a graph database. A vault of a few thousand notes can be held in memory by a script. A database becomes useful when you want to run many queries, combine several people's notes or serve other applications.

### Worked Example: Building a Query in Steps

Suppose you want to know *which incident notes touch something that the read replica copies*. Writing it in one attempt is hard. Build it in three steps and run each one.

Step 1 finds what the replica points to:

```cypher
MATCH (:Note {title: 'Read replica'})-[:LINKS_TO]->(t:Note)
RETURN t.title
```

The result is *Orders table*. Step 2 finds what else points to those same notes:

```cypher
MATCH (:Note {title: 'Read replica'})-[:LINKS_TO]->(t:Note)<-[:LINKS_TO]-(other:Note)
RETURN other.title, t.title
```

The result is *Reporting job* and *Order API*. Step 3 goes one link further back and keeps only incidents:

```cypher
MATCH (:Note {title: 'Read replica'})-[:LINKS_TO]->(:Note)
      <-[:LINKS_TO]-(:Note)<-[:LINKS_TO]-(i:Note)
WHERE i.title STARTS WITH 'Incident'
RETURN DISTINCT i.title
```

The result is *Incident 9 June*. Two habits are worth copying. Each step was checked against what you already knew about the vault, so a reversed arrow would have been caught at once. And the final filter relies on a naming convention, since every incident title starts with the same word. A `type: incident` property would be sturdier.

## RDF and the Legacy Semantic Web

The **Semantic Web** is the vision, set out by Tim Berners-Lee and colleagues in 2001, of a web whose links carry machine-readable meaning, so that software could combine facts from many sites. The set of standards built to carry it out, including RDF, RDF Schema, OWL and the SPARQL query language, is what this book calls the **legacy Semantic Web stack**. "Legacy" here means established and older in design, not unused. Large public datasets and many cultural and scientific institutions rely on it.

Its foundation is the **URI** (Uniform Resource Identifier), a string that identifies a thing globally, such as `https://example.org/pkg/OrderAPI`. It is the identifier from Chapter 4 made world-wide: two datasets that use the same URI mean the same thing. A **namespace** is a shared prefix that keeps URIs from colliding and shortens them, so that `ex:OrderAPI` stands for the long form. **Linked Data** is the practice of publishing data with URIs that can be looked up on the web and that link to other people's data.

### Triples

RDF, the Resource Description Framework, stores everything as **triples**. This pattern is called **subject predicate object**: the *subject* is the thing described, the *predicate* is the property or relationship, and the *object* is the value or related thing. In "Sam owns the order API", Sam is the subject, *owns* is the predicate and the order API is the object.

```turtle
@prefix ex: <https://example.org/pkg/> .

ex:SamRivera  ex:owns   ex:OrderAPI .
ex:OrderAPI   ex:reads  ex:OrdersTable .
ex:OrderAPI   ex:tier   1 .
```

This notation is called Turtle. A set of triples forms an **RDF graph**, with subjects and objects as vertices and predicates as edge names. A **triple store** is a database built to hold and query triples.

**SKOS**, the Simple Knowledge Organization System, is a W3C standard built on RDF for glossaries, thesauri and taxonomies. It supplies terms such as `skos:prefLabel` for the preferred name, `skos:altLabel` for a synonym and `skos:broader` for a parent concept. You may meet it where an organization publishes its business vocabulary.

## RDF Versus Property Graph

Both models are graphs. They differ in where facts can be attached.

| Aspect | RDF graph | Labeled property graph |
|---|---|---|
| Unit of data | Triple | Vertex or edge with properties |
| Identity | Global URIs | Internal identifiers plus your own properties |
| Properties on an edge | Not directly | Directly |
| Strength | Sharing and merging published data | Application data with facts about links |
| Query language | SPARQL | Cypher, GQL |

## Reification

**Reification** means treating a statement as a thing, so that you can say something about it. The need arises constantly in a personal knowledge graph. You want to record *when* one decision superseded another, *which meeting* a task came from, or *how confident* a suggested link is. Each is a fact about a link.

Take "Decision 12 supersedes Decision 7, recorded on 1 September." A triple has no identity of its own, so standard RDF reification builds a stand-in resource that describes it:

```turtle
ex:D12 ex:supersedes ex:D7 .

ex:stmt1 rdf:type      rdf:Statement ;
         rdf:subject   ex:D12 ;
         rdf:predicate ex:supersedes ;
         rdf:object    ex:D7 ;
         ex:recordedOn "2026-09-01" .
```

That is six triples for one dated link. The original triple is still needed, because describing a statement does not assert it. In a labeled property graph the same fact is one edge:

```text
(:Decision {id: 'D12'})-[:SUPERSEDES {recordedOn: '2026-09-01'}]->(:Decision {id: 'D7'})
```

And the query for "what was superseded after June?" stays a single pattern:

```cypher
MATCH (new:Decision)-[s:SUPERSEDES]->(old:Decision)
WHERE s.recordedOn > '2026-06-30'
RETURN new.id, old.id
```

## The Reification Problems

The **reification problems** are the practical costs of that workaround, and they are the main reason this course does not build on RDF:

1. **More data for each fact.** Every annotated link becomes several statements.
2. **Harder queries.** A question about a link must first find the stand-in resource and then match its parts.
3. **Harder reading.** A person looking at the data cannot see the fact in one place.
4. **Room for disagreement.** The stand-in and the original triple can drift apart, for example when one is deleted.

Extensions such as RDF-star address the problem and are outside the scope of this book. None of this makes RDF a poor choice for publishing shared reference data. It makes it an awkward one for a graph whose links carry dates, sources and confidence, which describes personal knowledge well.

#### Diagram: Edge Property Versus Reification

<iframe src="../../sims/edge-property-versus-reification/main.html" width="100%" height="684px"></iframe>

[Run Edge Property Versus Reification Fullscreen](../../sims/edge-property-versus-reification/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Edge Property Versus Reification</summary>
Type: microsim
**sim-id:** edge-property-versus-reification<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare how many statements RDF reification and a labeled property graph need to record facts about one link, predicting both counts as facts are added.

**Prerequisites:** triple, reification, edge property (sections above).

**Evidence of Mastery:** For 1, 2 and 3 facts about the link, the learner predicts the triple count and the edge count. Correct answers are in the table. Mastery is 5 of 6 predictions.

**Misconceptions:** (1) Adding a date to an RDF statement takes one more triple. (2) A property graph needs a new edge for each fact.

**Instructional Rationale:** Predicting counts as facts accumulate makes the difference in structure concrete.

**Content:**

The link: D12 supersedes D7. Facts added in order: recordedOn 2026-09-01; meeting "Architecture review"; confidence 0.9.

| Facts about the link | RDF triples | Property graph edges | Why (shown as feedback) |
|---|---|---|---|
| 1 | 6 | 1 | One original triple, four to describe it, one for the fact |
| 2 | 7 | 1 | Each further fact adds one triple or one property |
| 3 | 8 | 1 | The edge gains a third property and is still one edge |

**Provenance:** Computed from the reification pattern shown in the chapter. The decision data are illustrative.

**Rules:** Triples = 1 original + 4 describing + number of facts, when facts >= 1. Edges = 1 for any number of facts. Vertex creation is not counted in either model.

**Learner Activity:**

1. The learner predicts both counts for one fact.
2. The sim lists every triple and draws the edge with its property.
3. The learner adds the second and third facts, predicting each time.

**Feedback:** Each prediction is checked once. Correct: "Yes" plus the reason. Incorrect: the count and the reason.

**Starting State:** The bare link, with the question "Now record when this happened. How much do you have to write?"

**Chapter Anchors:** One dated link takes six triples in RDF and one edge in a labeled property graph.
</details>

## Key Takeaways

- A labeled property graph has labeled vertices and typed, directed edges, and both hold properties.
- A query draws a pattern; `MATCH` finds it, `WHERE` filters and `RETURN` reports.
- Cypher and the ISO standard GQL share pattern syntax; `INSERT` versus `CREATE` and repetition syntax are places they differ.
- RDF stores triples identified by URIs and suits published, shared data.
- Facts about a link need reification in plain RDF and are just edge properties in a property graph.

!!! mascot-celebration "You speak graph"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write backlink, two-hop, orphan and shortest-path queries, and explain reification problems without your feathers ruffling. That is a serious new tool.

[See Annotated References](./references.md)

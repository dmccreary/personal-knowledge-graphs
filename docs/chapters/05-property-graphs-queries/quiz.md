# Quiz: Property Graphs, Cypher and GQL, and the Legacy Semantic Web

Test your understanding of property graphs, Cypher, GQL and the Semantic Web with these review questions.

---

#### 1. What is GQL?

<div class="upper-alpha" markdown>
1. An ISO standard graph query language published in 2024
2. A query language written to search RDF triple stores
3. A database product in which Cypher was first developed
4. A shared prefix that keeps web identifiers from colliding
</div>

??? question "Show Answer"
    The correct answer is **A**. GQL, the Graph Query Language, is the international standard ISO/IEC 39075, published in 2024, and it adopts the pattern-drawing style of Cypher. The language for RDF (B) is SPARQL. Cypher began with the Neo4j database (C), which is not GQL. A shared prefix for identifiers (D) is a namespace.

    **Concept Tested:** GQL

    **See:** [Cypher and GQL](index.md#cypher-and-gql)

---

#### 2. In the RDF statement "Sam owns the order API", what is "owns"?

<div class="upper-alpha" markdown>
1. The subject
2. The object
3. The predicate
4. The namespace
</div>

??? question "Show Answer"
    The correct answer is **C**. RDF stores everything as triples of subject, predicate and object. The predicate is the property or relationship, here "owns". The subject (A) is Sam, the thing being described. The object (B) is the order API, the related thing. A namespace (D) is a shared URI prefix and is not one of the three parts.

    **Concept Tested:** Triple

    **See:** [Triples](index.md#triples)

---

#### 3. How does a graph query differ from traversing a graph by hand?

<div class="upper-alpha" markdown>
1. You must name every vertex that the software will visit
2. You describe the shape of the answer instead of the steps
3. You can only reach vertices that are one edge from the start
4. You receive a drawing of the whole graph instead of values
</div>

??? question "Show Answer"
    The correct answer is **B**. A graph query describes what you want, as a shape, and lets the software find every match. Traversal moves vertex to vertex along edges. Naming every vertex (A) would defeat the purpose. Queries can follow several edges, so C is wrong. A `RETURN` clause reports chosen values, not a picture of everything (D).

    **Concept Tested:** Graph Query

    **See:** [Traversal, Paths and Queries](index.md#traversal-paths-and-queries)

---

#### 4. What can an edge do in a labeled property graph?

<div class="upper-alpha" markdown>
1. Connect three or more separate vertices together in one single statement
2. Carry several labels in place of one relationship type
3. Exist without a direction when no type has been chosen
4. Hold its own properties along with a direction and type
</div>

??? question "Show Answer"
    The correct answer is **D**. In a labeled property graph each edge has a direction and a type and can carry any number of properties, so facts such as a start date sit on the link itself. An edge joins two vertices, not three (A). Vertices carry labels, while an edge has a type (B). Every edge has a direction (C).

    **Concept Tested:** Labeled Property Graph

    **See:** [The Labeled Property Graph](index.md#the-labeled-property-graph)

---

#### 5. Why is reification needed to date a link in standard RDF?

<div class="upper-alpha" markdown>
1. A triple store is unable to hold any values at all that are written as dates
2. A predicate must be a number before it can be queried
3. A triple has no identity to which a date can be attached
4. A URI changes each time a new fact about it is added
</div>

??? question "Show Answer"
    The correct answer is **C**. A statement in RDF is a bare triple, so to say something about it you build a stand-in resource describing its subject, predicate and object. Triple stores can hold dates (A), and the chapter's example records one. Predicates are not numbers (B). URIs are meant to stay stable identifiers, not change with each fact (D).

    **Concept Tested:** Reification

    **See:** [Reification](index.md#reification)

---

#### 6. Which query returns the notes that link to the note titled Orders table?

<div class="upper-alpha" markdown>
1. MATCH (:Note {title: 'Orders table'})-[:LINKS_TO]->(m:Note) RETURN DISTINCT m.title
2. MATCH (m:Note)-[:LINKS_TO]->(:Note {title: 'Orders table'}) RETURN m.title
3. MATCH (m:Note {title: 'Orders table'})-[:LINKS_TO]->(:Note) RETURN m.title
4. MATCH (m:Note) WHERE NOT EXISTS { (m)-[]-() } RETURN m.title
</div>

??? question "Show Answer"
    The correct answer is **B**. Backlinks come from an arrow that points into the named note, with the variable on the other end. Option A reverses it and returns what Orders table links to. Option C puts the variable on the named note, so it can only report that same title. Option D returns orphan notes, which have no edges at all.

    **Concept Tested:** Graph Pattern Matching

    **See:** [Graph Pattern Matching](index.md#graph-pattern-matching)

---

#### 7. In a new vault, you want each system vertex to be found as a system by queries. What should you give it?

<div class="upper-alpha" markdown>
1. A node label such as `:System`
2. A relationship type such as `:OWNS`
3. A namespace such as `ex:`
4. A saved query such as `orphans`
</div>

??? question "Show Answer"
    The correct answer is **A**. A node label names the kind of vertex and plays the role of an entity type, so a pattern can match `(:System)`. A relationship type (B) names the kind of edge, not of vertex. A namespace (C) shortens URIs in RDF. A saved query (D) belongs in a query library and does not classify anything.

    **Concept Tested:** Node Label

    **See:** [The Labeled Property Graph](index.md#the-labeled-property-graph)

---

#### 8. You often need to find systems with no owner but forget the syntax. What does the chapter suggest?

<div class="upper-alpha" markdown>
1. Move every unowned system into a separate folder
2. Rewrite the vault as RDF triples in a triple store
3. Run a shortest path query between all the systems
4. Keep a named, commented query in a query library
</div>

??? question "Show Answer"
    The correct answer is **D**. A query library is a saved, named and commented collection of queries you reuse, with the question written above each entry because that is what you will remember. A folder (A) would need manual upkeep. Converting to RDF (B) does not help recall syntax. Shortest paths (C) show how two notes connect, not missing owners.

    **Concept Tested:** Query Library

    **See:** [Query Libraries and Graph Databases](index.md#query-libraries-and-graph-databases)

---

#### 9. A two-hop query returns one note twice because two different paths reach it. What should change?

<div class="upper-alpha" markdown>
1. Reverse the arrow so that only backlinks are read
2. Add DISTINCT so the note is reported only once
3. Remove the node label so that fewer notes match
4. Replace MATCH with INSERT to merge the two paths
</div>

??? question "Show Answer"
    The correct answer is **B**. Each matching path produces a result, so two routes to Orders table list it twice unless `DISTINCT` is used. Reversing the arrow (A) asks a different question. Removing the label (C) would widen the match, not narrow it. `INSERT` (D) writes new data into the graph and does not merge query results.

    **Concept Tested:** Graph Traversal

    **See:** [Graph Pattern Matching](index.md#graph-pattern-matching)

---

#### 10. A graph's links must carry dates, sources and confidence values. Why does the course favor a property graph over RDF here?

<div class="upper-alpha" markdown>
1. RDF cannot be used to publish shared reference data for other people to reuse
2. RDF lacks any query language for retrieving stored statements
3. Property graphs give every vertex a globally unique web identifier
4. Facts about links sit on the edge instead of needing extra triples
</div>

??? question "Show Answer"
    The correct answer is **D**. With many annotated links, plain RDF needs several statements per fact and harder queries, while a property graph holds each as an edge property. RDF is actually suited to publishing shared data (A) and has SPARQL (B). Global URIs are a feature of RDF, not of property graphs (C).

    **Concept Tested:** RDF Versus Property Graph

    **See:** [The Reification Problems](index.md#the-reification-problems)

---

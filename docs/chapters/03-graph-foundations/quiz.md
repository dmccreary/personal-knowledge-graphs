# Quiz: Graph Foundations for Linked Notes

Test your understanding of graphs, linked notes and the entity vocabulary with these review questions.

---

#### 1. In a personal knowledge graph, what does an edge usually come from?

<div class="upper-alpha" markdown>
1. A folder that holds several related notes
2. A link written in one note to another note
3. A search that returns two matching notes
4. A layout that places two dots close together
</div>

??? question "Show Answer"
    The correct answer is **B**. An edge joins exactly two vertices and records that they are related, and in a note tool it usually comes from a link written in one note to another. A folder (A) groups notes without joining pairs. Search results (C) record no connection. Position in a drawing (D) carries no meaning, because only which dots are joined matters.

    **Concept Tested:** Edge

    **See:** [Graphs, Vertices and Edges](index.md#graphs-vertices-and-edges)

---

#### 2. What is the degree of a vertex?

<div class="upper-alpha" markdown>
1. The number of links needed to reach it from a hub
2. The number of types assigned to the note
3. The number of edges that touch it
4. The number of components that contain it
</div>

??? question "Show Answer"
    The correct answer is **C**. The degree of a vertex counts the edges touching it, and in a directed graph it splits into in-degree and out-degree. Option A describes a path length. Option B confuses degree with entity types. Option D is not meaningful, since a connected component is a group of mutually reachable vertices and degree is a property of one vertex.

    **Concept Tested:** Degree

    **See:** [Paths, Neighbors and Degree](index.md#paths-neighbors-and-degree)

---

#### 3. Which term describes a note with no links in or out?

<div class="upper-alpha" markdown>
1. Orphan note
2. Hub note
3. Index note
4. Fleeting note
</div>

??? question "Show Answer"
    The correct answer is **A**. An orphan note has degree 0, so it can be reached only by search or by browsing to its location. A hub note (B) is the opposite, with unusually high degree. An index note (C) lists entry points and therefore has many links. A fleeting note (D) is a rough reminder, defined by how finished it is and not by its links.

    **Concept Tested:** Orphan Note

    **See:** [The Graph View](index.md#the-graph-view)

---

#### 4. What is an attribute?

<div class="upper-alpha" markdown>
1. A shared category that describes a whole set of similar entities
2. A meaningful connection between two entities
3. A distinct thing that can be told apart from others
4. A named value that describes an entity or relationship
</div>

??? question "Show Answer"
    The correct answer is **D**. An attribute is a named value, such as a role or a frequency, that describes an entity or a relationship. Option A describes an entity type. Option B describes a relationship, which is what an edge represents. Option C describes an entity. The value of an attribute is just a value, not another thing you would open and explore.

    **Concept Tested:** Attribute

    **See:** [Attributes](index.md#attributes)

---

#### 5. Why do edge labels matter when you ask what will fail if a table goes offline?

<div class="upper-alpha" markdown>
1. They place the most dependent notes nearest to the table
2. They show which neighbors read it and which only copy it
3. They reduce the number of edges that touch the table
4. They turn every relationship into a symmetric relationship
</div>

??? question "Show Answer"
    The correct answer is **B**. An unlabeled graph shows which notes touch the table but not how. Labels such as `reads` and `copies` reveal that readers will fail while a replica might stand in. Option A confuses labels with layout, and distances carry no meaning. Labels do not remove edges (C), and they do not remove direction or make relationships symmetric (D).

    **Concept Tested:** Edge Label

    **See:** [Edge Labels](index.md#edge-labels)

---

#### 6. Which statement best describes a directed acyclic graph?

<div class="upper-alpha" markdown>
1. Its edges have no direction and every vertex has one parent
2. Its edges have direction and every vertex has one parent
3. Its edges have no direction and any path may form a loop
4. Its edges have direction and no path returns to its start
</div>

??? question "Show Answer"
    The correct answer is **D**. A directed acyclic graph has directed edges and no cycles, so no path leads from a vertex back to itself. A vertex may have any number of parents, which separates it from a hierarchy and rules out option B. Options A and C remove direction, which a DAG requires. Prerequisite chains are a typical example.

    **Concept Tested:** Directed Acyclic Graph

    **See:** [Hierarchies, Networks and Acyclic Graphs](index.md#hierarchies-networks-and-acyclic-graphs)

---

#### 7. Why does the chapter advise reading the lines, not the distances, in a graph view?

<div class="upper-alpha" markdown>
1. Positions come from a layout algorithm and can change
2. Distances show only the direction in which edges point
3. Long lines mark weak links that should be deleted
4. Close dots are always orphans that the tool has grouped
</div>

??? question "Show Answer"
    The correct answer is **A**. A graph view draws notes as dots using a layout algorithm, so adding one note can move others and two close dots need not be related. Distance does not encode direction (B) or link strength (C). Option D is wrong because orphans are defined by having no edges, not by where they are drawn.

    **Concept Tested:** Graph View

    **See:** [The Graph View](index.md#the-graph-view)

---

#### 8. When should a person's city be a relationship to a note and not an attribute?

<div class="upper-alpha" markdown>
1. When the name of the city is longer than a single written word
2. When only one person in your notes lives there
3. When you will ask questions that start from the city
4. When you read it only while viewing that person
</div>

??? question "Show Answer"
    The correct answer is **C**. Make the city a relationship if you will ask questions such as "whom do I know in London?" or if the city has facts of its own. Name length (A) and how many people live there (B) are not the test. Option D is the case for keeping it an attribute, since you only read the value while looking at the person.

    **Concept Tested:** Relationship

    **See:** [Attributes](index.md#attributes)

---

#### 9. Given the edges Sam owns Order API and Order API reads Orders table, what is the path length from Sam to Orders table?

<div class="upper-alpha" markdown>
1. 1
2. 3
3. 4
4. 2
</div>

??? question "Show Answer"
    The correct answer is **D**. Length counts the edges in a path, and Sam to Order API to Orders table uses two edges. A length of 1 (A) would make the table a direct neighbor of Sam, which it is not. A length of 3 (B) counts the vertices instead of the edges. There is no fourth step that would justify C.

    **Concept Tested:** Path

    **See:** [Paths, Neighbors and Degree](index.md#paths-neighbors-and-degree)

---

#### 10. A vault has links to `[[Ana]]`, `[[Ana Silva]]` and `[[Silva, Ana]]`. What is the most likely effect?

<div class="upper-alpha" markdown>
1. Three vertices each show only part of Ana's connections
2. One vertex collects together links about three quite unrelated things
3. A cycle forms and prevents paths from reaching Ana
4. A hub forms and should be split into smaller notes
</div>

??? question "Show Answer"
    The correct answer is **A**. One person with several names becomes several vertices, so each understates her degree and a query on one title silently misses the rest. Option B is the opposite fault, several things sharing one name. Different titles do not create a cycle (C), and splitting the links apart works against a hub forming (D). Choose one title and record aliases.

    **Concept Tested:** Vertex

    **See:** [Getting Vertices Right](index.md#getting-vertices-right)

---

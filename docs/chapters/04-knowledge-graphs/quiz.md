# Quiz: Knowledge Graphs and Knowledge Representation

Test your understanding of knowledge graphs and knowledge representation with these review questions.

---

#### 1. What is provenance?

<div class="upper-alpha" markdown>
1. The rule that says which values a property may hold
2. The value that picks out exactly one item over time
3. The list of agreed terms to use for a given purpose
4. The record of where a piece of knowledge came from
</div>

??? question "Show Answer"
    The correct answer is **D**. Provenance records who asserted something, when, from which source and by what process, so a claim can be checked or compared with a conflicting one. Option A describes part of a schema. Option B describes an identifier. Option C describes a controlled vocabulary. An AI-written statement not yet checked by a person is worth marking this way.

    **Concept Tested:** Provenance

    **See:** [Provenance](index.md#provenance)

---

#### 2. Which of these stores descriptions about items and not the items themselves?

<div class="upper-alpha" markdown>
1. Knowledge repository
2. Knowledge registry
3. Folder of Markdown notes
4. Shared document drive
</div>

??? question "Show Answer"
    The correct answer is **B**. A knowledge registry holds metadata such as names, definitions, types, owners and locations, like a library catalog or a business glossary. A knowledge repository (A) is the storage side that keeps the items themselves. A folder of Markdown notes (C) and a shared drive (D) are both examples of repositories.

    **Concept Tested:** Knowledge Registry

    **See:** [Knowledge Bases, Repositories and Registries](index.md#knowledge-bases-repositories-and-registries)

---

#### 3. In information-retrieval research, what is a personal knowledge graph mainly meant to do?

<div class="upper-alpha" markdown>
1. Let an assistant or service personalize what it does
2. Help an author think through ideas while writing notes
3. Give a whole organization one governed set of terms
4. Publish a person's notes as a public reference for others
</div>

??? question "Show Answer"
    The correct answer is **A**. Balog and Kenter describe a structured resource about entities personally related to its user, and its main purpose is delivering personalized services. Option B is the note-taking meaning of PKG. Option C describes an enterprise knowledge graph. Option D is not part of either meaning, since the individual owns the data.

    **Concept Tested:** Two Meanings of PKG

    **See:** [Two Meanings of PKG](index.md#two-meanings-of-pkg)

---

#### 4. What separates a knowledge graph from an arbitrary drawing of boxes and arrows?

<div class="upper-alpha" markdown>
1. It is large enough that no one person can read every part
2. It is drawn by a layout algorithm instead of by hand
3. The meaning of its entities and relationships is recorded as data
4. Its arrows are all directed and never form a cycle
</div>

??? question "Show Answer"
    The correct answer is **C**. A whiteboard drawing is a graph, but its meaning lives in people's heads and fades. A knowledge graph records names, types and relationships so that a person or program can interpret them later. Size (A) does not matter, since knowledge graphs range from very small to very large. Layout (B) and acyclicity (D) are not requirements.

    **Concept Tested:** Knowledge Graph

    **See:** [Knowledge Graphs](index.md#knowledge-graphs)

---

#### 5. How do personal and enterprise knowledge graphs mainly differ?

<div class="upper-alpha" markdown>
1. In the rules around them, such as governance and access
2. In structure, since only one of them uses typed edges
3. In storage, since only one of them can hold metadata
4. In content, since only one of them records real entities
</div>

??? question "Show Answer"
    The correct answer is **A**. The chapter says the two differ less in structure than in the rules around them: who decides what goes in, what inconsistency costs, how many rules are enforced and who has access. Typed edges (B), metadata (C) and real entities (D) can all appear in either kind of graph.

    **Concept Tested:** Enterprise Knowledge Graph

    **See:** [Personal and Enterprise Knowledge Graphs](index.md#personal-and-enterprise-knowledge-graphs)

---

#### 6. Why does a stable identifier help when a system is renamed?

<div class="upper-alpha" markdown>
1. The old title is deleted from every copy of the notes
2. The note's type is updated to reflect the new team name
3. The tool stops other notes from reusing the older title
4. Links can still match the note while the title changes freely
</div>

??? question "Show Answer"
    The correct answer is **D**. If links depend on the title, a rename forces every link to be rewritten, and outside copies may point nowhere. A unique, stable identifier keeps picking out the same item, so the title is only a label. It does not delete old titles (A), change types (B) or block reuse (C). Aliases can keep the old name findable.

    **Concept Tested:** Identifier

    **See:** [Identifiers](index.md#identifiers)

---

#### 7. You want to ask which vendors fail a data residency requirement. How should you record the link in a vendor note?

<div class="upper-alpha" markdown>
1. As a plain wiki link placed anywhere in the body
2. As a named property `fails` whose value is a link
3. As a tag shared by the vendor and requirement notes
4. As a folder that holds both of the related notes
</div>

??? question "Show Answer"
    The correct answer is **B**. A typed link records the kind of connection, so a query can select vendors by `fails`. A plain wiki link (A) says only that two notes are connected, even if a sentence explains why to a human. A shared tag (C) and a shared folder (D) group notes without recording which vendor failed which requirement.

    **Concept Tested:** Typed Link

    **See:** [Typed Links and Untyped Links](index.md#typed-links-and-untyped-links)

---

#### 8. A task note needs a due date that you can use to find overdue work. Which value should you record?

<div class="upper-alpha" markdown>
1. due: next Friday
2. due: before the holidays
3. due: 2026-12-18
4. due: as soon as possible
</div>

??? question "Show Answer"
    The correct answer is **C**. A property has a name, a value and a value type, and a real date can be sorted and compared, so a query can find what is overdue. "Next Friday" (A) changes meaning every week. "Before the holidays" (B) and "as soon as possible" (D) are readable to people but cannot be compared by software.

    **Concept Tested:** Property

    **See:** [Data Models, Properties and Metadata](index.md#data-models-properties-and-metadata)

---

#### 9. Your tags include #meeting, #meetings and #mtg, each finding only some meetings. What should you introduce?

<div class="upper-alpha" markdown>
1. A formal ontology with inference rules for meetings
2. A short controlled vocabulary with one agreed tag
3. A new identifier for every note that mentions a meeting
4. A separate folder to hold each of the three tags
</div>

??? question "Show Answer"
    The correct answer is **B**. A controlled vocabulary is an agreed list of terms used in place of whatever word comes to mind, so three drifting tags become one that finds everything. An ontology (A) is far heavier than the problem needs. Identifiers (C) pick out single items, not shared terms. Folders (D) would preserve the split.

    **Concept Tested:** Controlled Vocabulary

    **See:** [Schemas, Controlled Vocabularies and Thesauri](index.md#schemas-controlled-vocabularies-and-thesauri)

---

#### 10. A rule states that whatever reads something depends on it, so dependency queries include readers never recorded as dependents. Which structure provides this?

<div class="upper-alpha" markdown>
1. An ontology
2. A taxonomy
3. A thesaurus
4. A tag list
</div>

??? question "Show Answer"
    The correct answer is **A**. An ontology defines classes, relationships and logical rules precisely enough for software to draw conclusions that were never stated. A taxonomy (B) only arranges terms from general to specific. A thesaurus (C) records preferred, broader and related terms. A tag list (D) has no rules at all. Ontologies are rarely needed in personal use.

    **Concept Tested:** Ontology

    **See:** [Taxonomies and Ontologies](index.md#taxonomies-and-ontologies)

---

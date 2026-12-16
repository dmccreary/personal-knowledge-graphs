---
title: "Importing, Exporting and Mapping Notes"
description: "Moving notes and graph data between tools: import, export, flat files, batch conversion, link integrity, data and schema mapping, and pipelines"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:57:22"
version: 1.11
---

# Importing, Exporting and Mapping Notes

## Summary

This chapter covers moving notes and graph data between tools and formats: importing and exporting, flat files and CSV, batch conversion, link integrity and duplicate detection. It also covers data mapping, schema mapping and pipelines, including Markdown to a labeled property graph. After it, students can convert a small note collection and check the result.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Entity Resolution | 13 |
| Integration | 144 |
| Data Import | 15 |
| Data Export | 17 |
| Flat File | 8 |
| CSV | 1 |
| Batch Conversion | 6 |
| Round Trip | 3 |
| Link Integrity | 4 |
| Broken Link | 1 |
| Duplicate Detection | 1 |
| Data Mapping | 11 |
| Schema Mapping | 1 |
| ETL | 5 |
| Markdown to RDF | 1 |
| Markdown to LPG | 1 |
| Property Mapping | 1 |
| Vocabulary Mapping | 1 |
| Data Pipeline | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../05-property-graphs-queries/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)

---

!!! mascot-welcome "Moving day for your graph"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom after the move? Anyone can copy files; the art is arriving with the links, names and properties still attached. By the end of this chapter you will convert a small note collection and prove that nothing important fell off the truck.

Chapter 6 explained why open formats matter. This chapter is about actually moving knowledge: out of one tool, through a neutral form and into another tool or a graph database.

## Integration, Import and Export

**Integration** is making separate systems work together so that knowledge in one can be used in another. It may be a single transfer or a continuing connection. Every integration has the same three parts: get data out, change its shape and put it in.

**Data export** produces a copy of your data in a form that can leave the system. **Data import** reads such a copy into another system. The pair is only as good as its weaker half. An export that omits relations cannot be repaired by a clever importer.

Before trusting an export, check what it contains:

- every note, including archived ones
- attachments, not only references to them
- links, in a form that still identifies the target
- properties with their names and value types
- creation and modification dates

## Flat Files and CSV

A **flat file** is a file that holds records with no internal links or nesting, typically one record per line. It is the lowest common denominator of data exchange: almost every tool can read or write one.

**CSV** (comma-separated values) is the most common flat format. The first line names the columns. A graph is carried by two flat files, one for vertices and one for edges:

```text
nodes.csv
id,label,type
sys-1,Order API,System
db-1,Orders table,Data store
per-1,"Rivera, Sam",Person
```

```text
edges.csv
source,target,type,since
per-1,sys-1,OWNS,2025-03-01
sys-1,db-1,READS,
```

Two details cause most CSV problems. A value containing a comma must be quoted, as in the person's name above. And CSV records no value types, so a reader must be told that `since` is a date. Using identifiers in the edge file, and not titles, means a rename does not break the edges.

Worked example: turn each row of `nodes.csv` into a note and each row of `edges.csv` into a property link. This short script does it.

```python
import csv

nodes = {r["id"]: r for r in csv.DictReader(open("nodes.csv", encoding="utf-8"))}
links = {}
for e in csv.DictReader(open("edges.csv", encoding="utf-8")):
    target = nodes[e["target"]]["label"]
    links.setdefault(e["source"], {}).setdefault(e["type"].lower(), []).append(target)

for key, n in nodes.items():
    lines = ["---", f'id: {key}', f'type: "{n["type"]}"']
    for rel, targets in links.get(key, {}).items():
        lines.append(f"{rel}:")
        lines += [f'  - "[[{t}]]"' for t in targets]
    lines.append("---")
    open(f'{n["label"]}.md', "w", encoding="utf-8").write("\n".join(lines) + "\n")
```

The script reads both files, groups each node's outgoing edges by type and writes one Markdown file per node with typed links in its frontmatter. It is deliberately small. It assumes labels are safe as file names, and it drops the `since` value on the edge, a loss we return to below. Run it in an empty folder.

## Batch Conversion and Data Pipelines

**Batch conversion** is applying the same transformation to many files at once. Its virtue is consistency, and its danger is consistent damage: a bug does not ruin one note but every note. Work on a copy, convert a sample of ten first, read the results, then run the rest.

A **data pipeline** is a sequence of processing steps in which the output of one is the input of the next, run repeatedly and automatically. A pipeline for a vault might collect changed notes each night, parse them, check them and load them into a graph database. Pipelines need what one-off scripts skip: logs, error reports and safe re-running, so that running twice does not create everything twice.

**ETL** (extract, transform, load) is the standard name for the three stages:

| Stage | For a vault | Typical failure |
|---|---|---|
| Extract | Read Markdown files and attachments | Skipped folders, encoding errors |
| Transform | Parse frontmatter and links; map names and types | Unresolved links, wrong types |
| Load | Create vertices and edges | Duplicates on a second run |

!!! mascot-warning "Never convert your only copy"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A batch script runs a thousand edits before you can read the first. Copy the vault or commit it to version control first, convert the copy, and compare before you switch.

## Link Integrity and Broken Links

**Link integrity** is the property that every link points to something that exists and is the thing the author meant. A **broken link** points to nothing: the target was renamed, deleted, left behind or renamed by the converter.

The second half of the definition matters. A link that resolves to the *wrong* note is worse than a broken one, because nothing reports it. After any import, run three checks:

1. Count notes, links and attachments before and after.
2. List links whose target does not exist.
3. Open a sample of links by hand and confirm they land where intended.

Some links to missing notes are deliberate placeholders, so compare against the list of unresolved links *before* the move.

## Entity Resolution and Duplicate Detection

**Entity resolution** is deciding which records or mentions refer to the same real-world entity. When two sources are combined, `Ana Silva`, `A. Silva` and `asilva@example.org` may be one person or three. Good resolution uses several clues: a shared identifier (strongest), a matching email address, a similar name plus a shared team. A similar name alone is weak.

**Duplicate detection** is the narrower task of finding records that should be merged. Candidates can be found mechanically, by comparing titles after lowercasing and removing punctuation, or by checking whether one note's title appears among another's aliases. Merging should be confirmed by a person, because a wrong merge is much harder to undo than a missed one.

```text
"Order API"   normalizes to "order api"
"order-api"   normalizes to "order api"   -> candidate pair
"Order API v2" normalizes to "order api v2" -> not a candidate
```

## Round Trips

A **round trip** is exporting from system A, importing into system B, then exporting back and comparing with the original. It is the most revealing test there is, because every loss shows up as a difference.

Worked example with illustrative numbers. Sam takes 200 notes through a round trip.

| Measure | Before | After | Meaning |
|---|---|---|---|
| Notes | 200 | 200 | Nothing missing |
| Links | 640 | 602 | 38 links lost or turned to text |
| Aliases | 55 | 0 | The second tool has no aliases |
| Dated edge properties | 40 | 0 | No place to store them |

The equal note count would have passed a careless check. The other three rows are where the knowledge went.

## Data Mapping and Schema Mapping

**Data mapping** is stating, field by field, where each piece of source data goes in the target and how it is changed on the way. **Schema mapping** does the same one level up, between types and relationships: source type *Vendor* becomes target type *Supplier*.

**Property mapping** matches property names and values, such as `due` to `due_date`, or `done: yes` to `status: completed`. **Vocabulary mapping** matches terms from one controlled vocabulary to another, such as the tag `#db` to the glossary term *Database*. Write the mapping down as a table before writing any code. It is the specification, and it is where disagreements surface cheaply.

| Source (vault) | Target (graph) | Rule |
|---|---|---|
| File | Vertex labeled `Note` | One per file |
| `type:` | Additional vertex label | Capitalize; default `Note` only |
| `aliases:` | List property `aliases` | Keep all |
| Link-valued property | Edge typed by property name, in capitals | One per value |
| Body wiki link | Edge `LINKS_TO` | Ignore links inside code blocks |
| Unresolved link | Vertex with property `placeholder: true` | Keep, do not discard |

## Markdown to a Property Graph or RDF

**Markdown to LPG** conversion applies the table above. The result for one note might be:

```cypher
MERGE (s:Note {title: 'Order API'})
SET s:System, s.tier = 1
MERGE (t:Note {title: 'Orders table'})
MERGE (s)-[:READS]->(t)
MERGE (p:Note {title: 'Sam Rivera'})
MERGE (p)-[:OWNS {source: 'Sam Rivera.md'}]->(s)
```

`MERGE` creates a vertex or edge only if it is not already there, which makes the load safe to repeat. Edge properties such as `source` survive here without extra work.

**Markdown to RDF** conversion turns each note into a resource with a URI, the title into a label, each alias into an alternative label and each link into a triple:

```turtle
ex:sys-0042 rdfs:label "Order API" ;
            skos:altLabel "Orders service" ;
            ex:reads ex:db-0001 .
```

Build URIs from stable identifiers and not titles. An untyped link should become one generic predicate such as `ex:linksTo`; inventing a meaning the author never gave creates false facts. Facts about links need reification, as Chapter 5 described. In both directions, the prose of the note body has no natural graph form, so keep it as a text property or keep the file and store its path. The [integration pages](../../integration/index.md) give more detail.

#### Diagram: Markdown to Property Graph Converter

<iframe src="../../sims/markdown-to-property-graph/main.html" width="100%" height="940px"></iframe>

[Run Markdown to Property Graph Converter Fullscreen](../../sims/markdown-to-property-graph/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Markdown to Property Graph Converter</summary>
Type: microsim
**sim-id:** markdown-to-property-graph<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>
**Learning Objective:** The learner will apply a stated mapping table to two Markdown notes and predict the number of vertices and edges and the losses that result.

**Prerequisites:** data mapping, typed link, wiki link, placeholder vertex (sections above).

**Evidence of Mastery:** The learner enters a vertex count and an edge count and selects which items are lost, before conversion. Correct values are in Content. Mastery is all three correct within two attempts.

**Misconceptions:** (1) Unresolved links disappear. (2) The note body becomes edges.

**Instructional Rationale:** Predicting the output requires carrying out the mapping by hand.

**Content:**

Note 1, file "Order API.md": frontmatter type: System; tier: 1; reads: "[[Orders table]]". Body: "Owned by [[Sam Rivera]]. Locks noted in [[Incident 9 June]]."
Note 2, file "Orders table.md": frontmatter type: Data store; aliases: orders. Body: "Primary order data. See `[[not a link]]` in code."

Mapping: one vertex per file; each link-valued property is an edge typed by the property name; each body wiki link is a LINKS_TO edge; links inside code are ignored; each unresolved link creates one placeholder vertex.

| Quantity | Correct value | Why (shown as feedback) |
|---|---|---|
| Vertices | 4 | Two files plus placeholders for Sam Rivera and Incident 9 June |
| Edges | 3 | One READS and two LINKS_TO; the link in code is ignored |
| Lost | Order and wording of body text, unless stored as a property | The mapping has no place for prose |

Loss choices offered: body prose, aliases, tier value, note titles. Only body prose is lost.

**Provenance:** Synthetic notes; labeled "illustrative". The mapping is this chapter's table.

**Rules:** As stated in the mapping. Aliases become a list property and tier a numeric property.

**Learner Activity:**

1. The learner reads both notes and the mapping.
2. The learner enters counts and selects losses.
3. The sim builds the graph one mapping rule at a time.

**Feedback:** Two attempts. Wrong vertex count: "Count the unresolved links." Wrong edge count: "Check the code span and each property." Then the values and reasons are shown.

**Starting State:** Both notes and the mapping, with "How many vertices will this make?"

**Chapter Anchors:** Unresolved links become placeholder vertices; links inside code are ignored.
</details>

## Worked Example: One Integration, End to End

Sam's team wants the decision notes from a hosted workspace to appear in a shared graph. Walking through the whole job shows how the pieces above fit together.

**1. Decide the scope.** Only notes of type *Decision* are in scope, about 120 of them. Writing the scope down keeps private notes out by rule and not by luck.

**2. Export and inventory.** The export yields one Markdown file per page and a CSV file per database. Sam counts 120 files and 118 CSV rows. The two missing rows turn out to be archived decisions, which the database export skipped. Finding this now costs five minutes; finding it after the old workspace is closed would cost the records.

**3. Write the mapping.**

| Export item | Target | Rule |
|---|---|---|
| CSV column `Name` | Property `title` | Trim spaces |
| CSV column `Status` | Property `status` | Lowercase; reject values outside proposed, accepted, superseded |
| CSV column `Owner` | Edge `OWNS` from a Person | Match on name or alias; report no match |
| CSV column `Replaces` | Edge `SUPERSEDES` | Match on title |
| Markdown body | Property `body` | Keep as text |

**4. Convert a sample.** Ten records are converted and read by eye. Two have a status of "Done", which the old team used to mean *accepted*. Sam adds that line to the mapping instead of fixing the two files by hand, so that the next run handles it too.

**5. Load and check.** The full run creates 120 decision vertices. The report lists 4 owners that matched nobody and 6 `Replaces` values that matched no title. The six are decisions that were renamed. A person resolves them, and the fixes go into a small lookup file that the pipeline reads each time.

**6. Run it again.** A second run must change nothing. If it creates 120 new vertices, the load step is using creation where it needed matching.

The figures are illustrative. The pattern is general: scope, inventory, map, sample, load, check and repeat.

## Key Takeaways

- An integration extracts, transforms and loads; check what the export contains before anything else.
- Two CSV files, nodes and edges with stable identifiers, carry a graph between almost any tools.
- Verify link integrity by counts, unresolved-link lists and hand checks.
- Let a person confirm merges of suspected duplicates.
- A round trip shows what is lost.
- Write the mapping table before the code, and convert a copy.

!!! mascot-celebration "Arrived with all the furniture"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write a mapping, convert notes and prove with a round trip what survived. Nobody's links are sleeping on the pavement tonight.

[See Annotated References](./references.md)

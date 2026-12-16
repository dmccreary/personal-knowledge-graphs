---
title: "LLM Wiki Operations"
description: "The learner will explain which layers each of the three LLM wiki operations reads and writes."
status: scaffold
library: Mermaid
bloom_level: Understand
---

# LLM Wiki Operations



<iframe src="main.html" width="100%" height="604"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 13: Agent Access, the LLM Wiki and Agent Memory](../../chapters/13-agent-access-llm-wiki/index.md).

```text
Type: workflow
**sim-id:** llm-wiki-operations<br/>
**Library:** Mermaid<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain which layers each of the three LLM wiki operations reads and writes.

**Prerequisites:** raw source, wiki, wiki schema, ingest, query, lint, index file, log file (section above).

**Evidence of Mastery:** For each operation the learner predicts what it reads and writes before the path is shown. A prediction is correct when it matches the table. Mastery is 3 of 3.

**Misconceptions:** (1) Ingest edits the raw source. (2) A query never changes the wiki.

**Instructional Rationale:** Predicting the data flow of each operation shows whether the learner knows the role of each layer.

**Content:**

Layers: Raw sources; Wiki pages (including index and log); Schema file.

| Operation | Reads | Writes | Explanation shown |
|---|---|---|---|
| Ingest | Schema, new raw source, affected wiki pages | Wiki pages, index, log | The source is read and never changed |
| Query | Schema, index, relevant wiki pages | Optionally a new wiki page | A useful answer can be saved back |
| Lint | Schema, wiki pages | Fixes or a report on wiki pages, log | Looks for contradictions, stale claims, orphans and missing links |

**Provenance:** The pattern described by Karpathy in April 2026, as summarized in this chapter.

**Rules:** No operation writes to raw sources or to the schema.

**Learner Activity:**

1. The learner selects an operation and picks what it reads and writes.
2. The diagram shows the actual path.
3. The learner selects any layer to read what it holds.

**Feedback:** One attempt per operation, with the explanation. Score "n of 3".

**Starting State:** The three layers with "Which of these may the model never change?"

**Chapter Anchors:** Three layers and three operations; raw sources are immutable.
```

## Related Resources

- [Chapter 13: Agent Access, the LLM Wiki and Agent Memory](../../chapters/13-agent-access-llm-wiki/index.md)

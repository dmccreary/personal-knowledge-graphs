---
title: Trends in Personal Knowledge Graphs and Note-Taking Since 2022
description: What has changed in personal knowledge graphs and note-taking tools since April 6, 2022, with each trend tied to a dated source and graded for strength
---

# Trends in Personal Knowledge Graphs and Note-Taking Since 2022

The first article that led to this book was published on April 6, 2022. This page records what has changed since then. Each trend names its source and says how strong that source is. A trend that rests only on a vendor's announcement is described as an announcement.

## Timeline

| Date | Event | Source grade |
|---|---|---|
| October 8, 2021 | Workshop on Personal Knowledge Graphs held at AKBC 2021; report published in SIGIR Forum in June 2022 | Primary (the report) |
| April 6, 2022 | First article in this series published | Primary |
| October 13, 2022 | Obsidian reaches version 1.0 | Secondary (Wikipedia) |
| February 2023 | Notion releases its AI chatbot | Secondary (Wikipedia) |
| February 1, 2024 | *An ecosystem for personal knowledge graphs* published online in *AI Open* | Primary |
| May 2024 | PKG API paper in the WWW 2024 companion proceedings | Primary (author's publication list) |
| November 25, 2024 | Anthropic introduces the Model Context Protocol (MCP) | Primary |
| September 2025 | Notion 3.0 adds an AI agent | Secondary (Wikipedia, citing CNBC) |
| September 24, 2025 | Case study of researchers using Obsidian posted to arXiv | Primary (preprint) |
| April 4, 2026 | Andrej Karpathy posts the "LLM Wiki" gist | Primary |
| July 28, 2026 | Roam announces its MCP as officially out | Secondary (newsletter citing the post) |
| January to June 2026 | Google adds NotebookLM to the Gemini app, then ships agentic source discovery on June 8 | Primary (Google posts) |
| September 15 to October 19, 2026 | Notion ships skills, MCP connections, column permissions and rebuilt agents | Primary (release notes) |
| October 5 to December 9, 2026 | Obsidian releases 1.14, 1.15 and 1.16 | Primary (changelog) |
| November 16, 2026 | Mem announces it will shut down on January 15, 2027 | Primary (vendor blog) |

## Trend 1: Two Meanings of "PKG" Are Both Maturing

The research meaning and the note-taking meaning have grown in parallel without much contact.

In research, Balog and Kenter defined a personal knowledge graph in 2019 as a resource of structured information about entities personally related to its user, with the user at the center and links to external data. The 2024 survey in *AI Open* sharpens the definition around two points: data ownership by one individual, and personalized services as the main purpose. It proposes an ecosystem in which the PKG has clear interfaces to data sources and services.

In practice, people build linked notes. A text search of the survey's full text for the tools in this book found no mention of Obsidian or Roam, and the case study cited on the [evidence page](../evidence/index.md) does not cite the PKG research literature either. The two fields describe similar structures in different vocabularies.

*Evidence strength: primary sources; the absence of mention is a reading of one survey, not of the whole field.*

## Trend 2: Structure Is Moving Into Notes

Early note-taking tools offered links and little else. Since then:

- Obsidian added database-style views over note properties, called Bases, and by October 2026 added a kanban view and reorderable filters.
- Notion, already built on databases, added column-level permissions and version history for databases in October 2026.
- Obsidian 1.16 adds a default template for new notes and tag renaming, which help a vault keep one shape.

A typed property is a small step toward the labeled property graphs covered in the integration section. It is what lets a note be queried as data.

*Evidence strength: primary (vendor changelogs). These show what was released, not how many people use it.*

## Trend 3: Agents Can Read and Write Personal Notes

On November 25, 2024, Anthropic introduced MCP, an open standard for connecting AI applications to data sources through servers and clients. By late 2026 all three tools in this book have an MCP path:

- Notion lists MCP connections to more than 150 tools and a memory-sync feature.
- Roam announced an MCP in July 2026 that lets Claude and ChatGPT read and write a graph.
- Obsidian extended its URI and command-line commands in 1.15, and a public repository teaches agents to use Markdown, Bases and JSON Canvas.

Roam's own 0.9.0 note shows the risk: it fixed block corruption during agent edits.

*Evidence strength: primary for MCP and for Notion and Obsidian; secondary for Roam.*

## Trend 4: The LLM-Maintained Wiki

On April 4, 2026, Andrej Karpathy published a gist titled "LLM Wiki", described as a pattern for building personal knowledge bases with language models. It has three layers: immutable raw sources, a wiki of Markdown pages that the model writes and cross-links, and a schema file such as `CLAUDE.md` or `AGENTS.md` that sets the structure. The model ingests sources, answers questions, and runs checks for contradictions and orphan pages. Obsidian is the viewer.

This inverts the older practice. The person used to write and link the notes; here the person supplies sources and questions, and the model does the linking. This book's own repository follows a related convention, in that one agent-instruction file holds the rules.

*Evidence strength: the gist is a primary source for the pattern. No study of how many people use it, or how well it works, was found.*

## Trend 5: Typed Objects and Source-Grounded Chat

Tools launched or rebuilt since 2022 put typed structure at the center. In Tana and Anytype, every item has a Type that defines its properties. Capacities and Heptabase offer typed objects and tag databases. NotebookLM goes a different way: it answers from a set of sources the user chose and attributes them. The [newer tools page](../tools/newer-tools.md) has the details and sources.

*Evidence strength: primary (vendor pages). No usage numbers were found.*

## Trend 6: Portable Instructions

Notion 3.7 and 3.8 let teams export skills to other assistants and sync them through an API. Obsidian's public skills repository does the same for vault conventions. A skill packages how to work with a body of notes, apart from the notes themselves.

*Evidence strength: primary for Notion; the Obsidian repository exists and is described by its own page, but its creation date is unverified.*

## Trend 7: Automatic Capture

Notion's Notetaker, released December 1, 2026, turns meetings into transcripts, summaries and action items that agents can use. Capture used to need effort from the person. As it becomes automatic, the constraint shifts from capturing to organizing and retrieving, which is where the only empirical study found for this edition says the effort goes.

*Evidence strength: primary for the release; the link to retrieval effort is an inference from one small study.*

## Trend 8: Agent Memory Graphs

Open-source projects such as Graphiti, Mem0 and Cognee build graphs from a person's text so that an agent can remember it, and the chat assistants from Anthropic and OpenAI now keep editable memories. These come from the agent world, not the note-taking world, and are closest to the research meaning of a PKG. The papers for Graphiti's parent project and Mem0 report their own benchmark results, and no independent comparison was found.

*Evidence strength: primary for the projects and papers; the results are the authors' own.*

## Trend 9: Ownership and Access Move to the Foreground

The *AI Open* survey puts the individual's control over their data at the center of its definition. Notion's column permissions and revocable MCP connections, and Roam's and Obsidian's local access paths, are different answers to the same question: who may read and change a person's notes. The enterprise appendix and the integration section treat this in detail.

## A Warning: Services Can Disappear

Mem, an AI note app that relaunched as Mem 2.0 in October 2025, announced in November 2026 that it will shut down on January 15, 2027, with notes read-only from December 18, 2026. Notion's own release history includes an email product whose shutdown was announced in June 2026. A graph kept in an open format that can be exported is the defense.

## What Is Not a Trend

Some claims circulate widely and have no traceable source. This book does not repeat them:

- Percentages for "users who switched" or "minutes saved per day" found on blogs and vendor-adjacent sites, with no study behind them
- User-count estimates that compare tools, without the same counting method
- Claims that a particular method, such as the Zettelkasten or a "second brain", improves learning or productivity. No controlled study of this was found for this edition.

## Questions for Students

1. Pick one trend. What would be the strongest evidence that it matters for how people work, and how far is that from the evidence listed here?
2. The LLM-maintained wiki and the human-maintained vault answer the same need differently. Which retrieval route from the case study does each one favor?
3. Which trend raises the most privacy risk for an employee who keeps work notes in a personal tool?

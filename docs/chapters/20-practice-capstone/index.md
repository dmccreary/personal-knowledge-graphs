---
title: "Practice Projects and Capstone Work"
description: "Practice projects from a typed-link convention to an integration plan, the tool continuity plan and the capstone project"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:02:37"
version: 1.11
---

# Practice Projects and Capstone Work

## Summary

This chapter applies the concepts through practice projects: a typed-link convention, a vault design and starter vault, a note quality review, study and interview protocols, an integration plan, a prototype and a tool continuity plan. It ends with the capstone project. After it, students can complete and present a project that connects notes, graphs, evidence and decisions.

## Concepts Covered

This chapter covers the following 13 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Service Shutdown Risk | 3 |
| Tool Continuity Plan | 2 |
| Typed-Link Convention | 4 |
| Vault Design | 3 |
| Starter Vault | 2 |
| Note Quality Review | 2 |
| Study Protocol | 4 |
| Interview Protocol | 2 |
| Integration Plan | 3 |
| Prototype | 2 |
| Capstone Project | 1 |
| Replication Study | 1 |
| Source-Graded Evidence Table | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../05-property-graphs-queries/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)
- [Chapter 7: Links, Blocks, Properties and Canvases](../07-links-blocks-properties/index.md)
- [Chapter 8: Obsidian, Roam Research, Notion and Tool Releases](../08-obsidian-roam-notion/index.md)
- [Chapter 9: Importing, Exporting and Mapping Notes](../09-import-export-mapping/index.md)
- [Chapter 10: APIs, NLP Services and Autocomplete](../10-apis-nlp-autocomplete/index.md)
- [Chapter 11: Security, Privacy and Ownership of Personal Knowledge](../11-security-privacy-ownership/index.md)
- [Chapter 12: Language Models, AI Assistants, Agents and MCP](../12-llms-agents-mcp/index.md)
- [Chapter 13: Agent Access, the LLM Wiki and Agent Memory](../13-agent-access-llm-wiki/index.md)
- [Chapter 14: AI Meeting Notetakers](../14-ai-meeting-notetakers/index.md)
- [Chapter 15: Decision Records, Decision History and Decision Prediction](../15-decision-records/index.md)
- [Chapter 16: Evidence and Source Grading](../16-evidence-source-grading/index.md)
- [Chapter 17: Study Methods and Retrieval Routes](../17-study-methods-retrieval/index.md)
- [Chapter 18: Knowledge Management Programs and Change](../18-km-programs-change/index.md)
- [Chapter 19: Enterprise Integration of Personal Knowledge Graphs](../19-enterprise-integration/index.md)

---

!!! mascot-welcome "Your turn to build"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? This time you decide. By the end of this chapter you will have a project that connects notes, graphs, evidence and decisions, and something real to show for it.

Each project below states what to produce and how to tell that it is good. Do them in any order that your interest suggests, though each builds a part of the capstone.

## Project 1: A Typed-Link Convention

A **typed-link convention** is a short written agreement about which link types a vault uses and how to write them, so that another person, or an agent, can follow it. Keep it to one page. For each type give its name, what it joins, the sentence it stands for and an example.

| Link property | From | To | Reads as |
|---|---|---|---|
| `owns` | Person | System | "Ana owns the order API" |
| `affects` | Decision | System | "D-012 affects the order API" |
| `based_on` | Decision | Note | "D-012 is based on the incident review" |
| `supersedes` | Decision | Decision | "D-012 supersedes D-004" |

It is good when a friend can type ten notes using only the page, and your queries find them.

## Project 2: Vault Design and a Starter Vault

A **vault design** states how a vault is organized and why: folders, tags, note types, naming rules, the link convention, templates, privacy boundaries and the tool's license and format. A **starter vault** is a working copy of that design, with templates and a few example notes, that someone else can open and use.

Judge the design by retrieval. Write five questions that a user would ask, then show the route to each answer. It is good when the answers can be reached without you explaining anything.

## Project 3: A Note Quality Review

A **note quality review** is a systematic check of a sample of notes against stated criteria. Choose 20 notes at random, not your favorites, and score each.

| Criterion | Question | Score 1 if |
|---|---|---|
| Title | Would you recognize it in a list? | It names the idea |
| Atomicity | One idea? | No "and" needed |
| Context | Understandable without your memory? | A stranger could follow it |
| Source | Can claims be checked? | Sources are linked |
| Links | Can it be reached? | At least one link in, and resolves |

A total below 60 of 100 points to a habit to change at capture time, and the low-scoring criterion says which.

## Project 4: Study and Interview Protocols

A **study protocol** is the plan written before data collection: the question, who will be studied, how they are chosen, what they will do, how data are analyzed and how privacy and consent are handled. An **interview protocol** is its script: opening, consent wording, main questions, follow-up probes and tasks.

Prefer questions about specific events. "Show me the last note you went looking for. What did you do first?" yields more than "How do you organize notes?" Pilot the script on one person, then revise. If your institution requires ethics review, obtain it before recruiting.

A **replication study** repeats an earlier study to test its findings, here ideally the Obsidian case study with a different group. State what you keep the same, what you change and what result would count as a different finding.

## Project 5: A Source-Graded Evidence Table

A **source-graded evidence table** applies Chapter 16 to one claim you care about, such as "agents using MCP can answer questions about a vault reliably." Collect at least eight sources. For each record the claim, source, date, grade, what it shows and what it does not. Finish with three sentences: what is supported, what is not and what study would settle it.

## Project 6: An Integration Plan

An **integration plan** describes how a group's personal graphs will connect to a shared one. For a department of 200 people it covers:

1. The problem and the sponsor.
2. Roles, sharing permissions and any column-level limits.
3. Canonical entities, their source and their steward.
4. The data pipeline or PKG API, and what it never touches.
5. The line between work and personal notes.
6. Merge and conflict rules.
7. Enterprise search and how it filters by permission.
8. A pilot, its success metrics and its stop rule.
9. Change management and incentives.

It is good when a skeptical reader can find the answer to "What happens to my private notes?" in under a minute.

!!! mascot-tip "Smallest slice first"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before building anything big, push one note all the way through: capture, type, link, query, share. Whatever breaks on one note would have broken on a thousand.

## Project 7: A Prototype

A **prototype** is a small working version built to learn something. One good choice connects a vault to an agent through MCP and reports which answers are grounded in notes. Use synthetic or non-sensitive notes, start read-only and snapshot before granting any write access.

Write ten questions with known answers, including two that the vault cannot answer. Record for each whether the answer is correct, whether the cited note supports it and whether the agent admitted not knowing. The two unanswerable questions are the most revealing.

| Result | Meaning |
|---|---|
| Correct and supported | Grounded |
| Correct, citation does not support | Right by luck or background knowledge |
| Wrong with a citation | The dangerous case |
| "I could not find it" on an unanswerable question | Desired behavior |

### Test a Personal Agent Team

Extend the [single-writer policy](../13-agent-access-llm-wiki/index.md#many-readers-one-writer) to your prototype. Make a table with one row per role, including the writer. List the notes each may read, the proposals it can submit and the changes that need your approval.

Test the design on a copy of one contact note. Have two roles propose updates to different fields, then repeat with conflicting updates to the same field. You can play the roles yourself. Submit the proposals, the resulting note and the log. A successful run preserves both independent changes and leaves the conflict for you to resolve.

## Project 8: A Tool Continuity Plan

**Service shutdown risk** is the chance that a tool you depend on stops being available, or changes so that you can no longer use it. It depends on who runs it, where your data lives and how complete the export is. Mem's announcement of November 2026, ending service on January 15, 2027, gave users about two months, with notes read-only from December 18.

A **tool continuity plan** says what you will do if that happens:

1. **Inventory**: notes, attachments, links, properties, automations.
2. **Export**: the method, the format and how often; your export right.
3. **Round trip**: a tested import into a named alternative, with losses listed.
4. **Backup and restore**: where copies are and when you last restored.
5. **Trigger**: what news starts the move, and who decides.
6. **Timeline**: whether the move fits within a short notice period.

#### Diagram: Tool Continuity Plan Checker

<iframe src="../../sims/tool-continuity-plan-checker/main.html" width="100%" height="734px"></iframe>

[Run Tool Continuity Plan Checker Fullscreen](../../sims/tool-continuity-plan-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Tool Continuity Plan Checker</summary>
Type: microsim
**sim-id:** tool-continuity-plan-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess whether each of four continuity situations can complete a move within the notice period, and name the step that blocks it.

**Prerequisites:** export, round trip, backup, restore, service shutdown risk (section above).

**Evidence of Mastery:** For each situation the learner chooses "Safe" or "At risk" and, if at risk, the blocking item. Mastery is 4 of 4 within two attempts each.

**Misconceptions:** (1) Having an export button means the data is safe. (2) Sync counts as backup.

**Instructional Rationale:** Judging complete situations against the plan requires weighing export, testing and time together.

**Content:**

Notice period in every case: 60 days.

| # | Situation | Correct judgment | Why (shown as feedback) |
|---|---|---|---|
| 1 | Local Markdown files, restore tested last month, second editor tried | Safe | Data and a tested alternative exist |
| 2 | Hosted tool, export never run | At risk: round trip | Losses are unknown |
| 3 | Hosted tool, export tested, repair of relations needs 90 working days | At risk: timeline | The repair does not fit in 60 days |
| 4 | Cloud sync only, no separate copy | At risk: backup | Sync copies deletions and ends with the service |

Blocking item choices: inventory, export, round trip, backup, timeline.

**Provenance:** Synthetic situations; labeled "illustrative".

**Rules:** A situation is safe when export is possible, a round trip has been tested, an independent backup exists and repair time <= notice period.

**Learner Activity:**

1. The learner reads a situation.
2. The learner judges it and names any blocking item.
3. The sim explains.

**Feedback:** Two attempts, then the answer and reason. Score "n of 4".

**Starting State:** Situation 1 with "The service announces it will close in 60 days. Are you ready?"

**Chapter Anchors:** The plan has six items; Mem gave about two months.
</details>

## The Capstone Project

The **capstone project** is one substantial piece of work that draws together at least three of the chapters' strands and ends in something others can inspect. The options are:

1. A literature and source review, with grades, of how people use a PKG tool.
2. A typed-link vault and a one-page guide for it.
3. An integration proposal for a department of 200 people.
4. A replication of the Obsidian case study with a different group.
5. A decision history for a real team, with a template, at least 20 linked records and a tested prediction.
6. A comparison of two meeting notetakers on the same recorded meeting.
7. A tool continuity plan showing how a vault would move if its service shut down.

Whatever you choose, your submission should meet these checks:

| Check | Evidence a reviewer looks for |
|---|---|
| Notes and graph | A small library of queries with what each answers |
| Evidence | Claims graded, limits stated |
| Decisions | Key choices written as decision records |
| Safety | Consent obtained where people are involved; a human reviews anything an agent writes or shares |
| Honesty | What did not work, and what remains unknown |

!!! mascot-encourage "Big projects are small projects in a trench coat"
    ![Zettel offering an encouraging gesture](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    A capstone can feel too large to start, and that is normal. You have already written queries, graded sources and drafted records; pick one question, make the smallest version this week and grow it.

## Key Takeaways

- Write conventions and designs that someone else can follow without you.
- Review notes by random sample against stated criteria.
- Plan studies before collecting data, and protect participants.
- Test a prototype with questions it cannot answer.
- Plan for a tool's end while the tool still works.

!!! mascot-celebration "Flight feathers earned"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    From a single note to a graph that teams, queries and agents can use, you now have the whole path, plus the good sense to check where claims come from. Whooo's linked to whom? You can answer that now, and prove it.

[See Annotated References](./references.md)

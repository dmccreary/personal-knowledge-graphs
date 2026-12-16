---
title: Course Description for Personal Knowledge Graphs
description: A detailed course description for Personal Knowledge Graphs covering the research and note-taking meanings of PKG, tools and AI trends as of December 2026, evidence about practice, and enterprise integration, with learning objectives in the 2001 Bloom Taxonomy
quality_score: 98
---

# Course Description

**Title:** Personal Knowledge Graphs: Tools, Evidence, and Enterprise Integration

**Target Audience:** Professional development and college upper-level undergraduate or graduate students: knowledge workers, researchers, students, writers, solution architects, developers and knowledge managers.

**Prerequisites:** Comfort reading and writing Markdown, and a general idea of what a database is. No graph database, RDF or machine learning experience is assumed. Prior use of a note-taking tool such as Obsidian, Roam Research or Notion is helpful but not required.

## Course Overview

A personal knowledge graph (PKG) is a way of storing what one person knows as connected notes: each idea is a vertex, and each link between ideas is an edge. The name has two lineages that this course keeps apart. In information-retrieval research, a PKG is a structured resource about the entities in one person's life, built so that an assistant can personalize its answers. In everyday practice, "PKG" describes the linked-note vaults that people build in tools such as Obsidian, Roam Research and Notion, often called a "second brain". Both meanings matter, and they have barely met: a 2024 survey of the research field does not mention any of those tools.

When Dan McCreary published his first article on personal knowledge graphs on April 6, 2022, note-taking tools could not suggest links on their own, and most had little access control. Since then the field has changed quickly. AI agents can now read and write note collections through the Model Context Protocol (MCP), note tools have added typed properties and database-style views, and a pattern in which a language model maintains a cross-linked Markdown wiki has spread. AI meeting notetakers now turn spoken meetings into transcripts, summaries and action items that feed a person's notes. A second generation of tools, such as Tana, Capacities, Anytype and NotebookLM, is built around typed objects, source-grounded chat or meeting capture, and open-source libraries now build memory graphs for agents from a person's own text. Decisions are the knowledge that organizations lose most often, so the course treats the decision record, the decision history and decision prediction as key concepts. Services also disappear: one AI note app announced in November 2026 that it will shut down in January 2027. This course covers where the tools stand as of December 2026, and the reasons that things changed.

**Personal agents** are central to how a PKG is now used. A personal agent works on one person's behalf, reading that person's graph to prepare, remind and follow up, and helping to keep it detailed and current. Agents can take roles, such as maintaining contacts, keeping the calendar current and turning new email into updates. This makes centralized, connected notes more important than ever, because the graph is the shared structure that coordinates the work of many agents. The course teaches a safe arrangement: many agents may read the graph, but only one writes to it at a time.

The course is grounded in evidence about practice, and it teaches students to judge that evidence. Peer-reviewed studies of how people use PKGs are scarce and small, while vendor release notes, user-count claims and community posts are plentiful and uneven. Students learn to tell a primary source from a secondary one, to read an evidence claim critically, and to design a small study of their own. The course ends with the problem that motivated the original article: how to connect the personal graphs of many employees to an enterprise knowledge graph while respecting access control, ownership and privacy.

!!! note "Where the course spends its time on graph technology"
    The course does not spend much time on the legacy Semantic Web stack or on OWL reasoning. Queries in this course are simple **Cypher** and **GQL** queries over a labeled property graph. GQL is a key concept: students learn what it is, how it relates to Cypher, and how to read and write basic pattern-matching queries over a personal knowledge graph. RDF, SKOS and OWL appear only as background, so that students can recognize them when they meet them.

    The main reason is **reification problems**. A personal knowledge graph constantly needs facts about a link: when a decision superseded another, which meeting a task came from, or how confident a suggested link is. In RDF a statement is a bare triple with no identity or properties of its own, so a fact about a statement has to be built from extra statements, a workaround called reification. That makes simple questions harder to write and the data harder to read. In a labeled property graph the same fact is a property on the edge. Extensions that address this, such as RDF-star, exist but are not covered.

## Main Topics Covered

1. **Two meanings of "personal knowledge graph":** the research lineage (Balog and Kenter, 2019), the note-taking lineage, and why the difference matters.
2. **Note-taking foundations:** capture, linking and retrieval; folders, tags and links; Zettelkasten, the "second brain" and other methods; one-concept-per-note.
3. **Graph and knowledge-representation foundations:** vertices, edges, typed and untyped links, properties, labeled property graphs, and **graph queries written in Cypher and GQL**, the ISO standard Graph Query Language. SKOS, RDF and the legacy Semantic Web stack are covered briefly as background, including the reification problems that are the reason the course does not build on them.
4. **Open formats and structure in notes:** Markdown, links, aliases, metadata properties, typed links, database-style views and canvases.
5. **The tools, as of December 2026:** Obsidian, Roam Research and Notion, their recent releases, their data models and how to compare them; newer AI-integrated tools such as Tana, Capacities, Anytype and NotebookLM; and the risk of a service shutting down.
6. **AI and agents over personal notes:** personal agents that use and maintain a PKG, their roles (contacts, calendar, email), coordinating many agents through the graph, the many-readers, single-writer practice, language-model assistance, MCP, agent skills, the LLM-maintained wiki pattern, source-grounded chat, agent memory graphs, retrieval over notes, and the limits of each.
7. **AI meeting notetakers:** how a tool turns a recorded or live meeting into notes. The outputs covered are these summary types:

    - the **transcript**, which is the record the other outputs come from
    - a **narrative summary** of what was discussed
    - **action items**, with an owner and a due date where the meeting states them
    - **decisions** made, which become decision records (topic 8), and **open questions** left unresolved
    - **follow-up drafts**, such as a message to attendees
    - **pre-meeting briefs** that bring earlier notes and context to the next meeting
    - **structured summaries** written into typed records, such as a Person or Decision
    - a **searchable archive** of past meetings, which also gives AI agents context

    The topic also covers bot-free capture, connecting meeting notes to a personal knowledge graph, checking a summary against its transcript, and recording consent.

8. **Decision records, decision history and decision prediction:** capturing decisions as first-class notes, and using them over time.

    - A **decision record** is a note about one decision. It holds the context, the options considered, the choice, the rationale, the owner, the date, the status and, later, the outcome.
    - A **decision history** is the linked set of decision records over time, with relations such as "supersedes", "based on" and "affects" to people, projects and the notes a decision relied on. It answers why something was decided and what depended on it.
    - **Decision prediction** uses a decision history to estimate what a new decision, or the outcome of a decision, is likely to be. It covers what data a history must hold to support a prediction, how to test one, and the limits and risks of predicting from a small personal or team history.

    The topic also covers where decisions come from, such as meeting summaries, and how a decision record is written as a typed note in a personal knowledge graph and queried.

9. **Evidence about practice:** how people organize and retrieve notes, what existing studies show, how to read usage and adoption claims, and how to grade sources.
10. **Integration patterns:** importing and exporting Markdown, flat files, labeled property graphs, RDF (briefly), formal vocabularies, autocomplete and NLP services.
11. **Enterprise integration:** PKG-to-EKG integration, the Chief Knowledge Officer, business value and metrics, and the merge problem when private notes become shared knowledge.
12. **Security, privacy and ownership:** role-based access control, authentication, local-first and cloud trade-offs, sending notes to AI services, and who owns an employee's notes.

## Topics Not Covered

- Building and operating enterprise-scale graph databases, query tuning and cluster administration
- The legacy Semantic Web stack and OWL reasoning beyond a short introduction; SPARQL is not taught, and queries use Cypher and GQL
- RDF-star, the RDF extension for making statements about statements
- Formal ontology engineering in depth, such as description logic
- Training or fine-tuning language models, and the internals of embeddings and vector databases (they are treated only as users of these tools see them)
- Product purchasing guides, price comparisons and "best app" rankings; tools are used here as case material, not recommendations
- Building speech-recognition or transcription systems; meeting notetakers are treated as products, not as engineering projects
- Building production machine-learning systems for decision prediction; the course treats prediction as a question of data, testing and risk
- Building a memory graph library; the open-source agent memory projects are treated only as users see them
- Productivity self-help and habit coaching beyond the note-taking methods listed above
- Decentralized personal data stores such as Solid, except as a point of comparison
- Scholarly history of the Zettelkasten and Vannevar Bush's Memex beyond what is needed for context

## Learning Outcomes

After completing this course, students will be able to:

### Remember
*Retrieving, recognizing, and recalling relevant knowledge from long-term memory.*

- State what GQL is, and that it is the ISO standard graph query language that follows the pattern-matching style of Cypher.
- Define personal knowledge graph under both the research and the note-taking meaning, and state the main difference between them.
- List the main elements of a graph: vertex, edge, type, property, alias and subgraph.
- Recall the four retrieval routes found in an Obsidian case study: the search field, the tag list, tags inside a note and links inside a note.
- Name the tools covered in the book, and recall the headline features of each tool's most recent releases.
- Define decision record, decision history and decision prediction, and list the fields of a decision record: context, options considered, decision, rationale, owner, date, status and outcome.
- List the summary types an AI meeting notetaker can produce, such as the transcript, summary, action items, decisions, follow-ups and pre-meeting briefs.
- Recall the three evidence grades used in this book: primary, secondary and unverified.
- State what MCP stands for and what it connects.
- Define personal agent, and list roles one can play in keeping a PKG current.

### Understand
*Constructing meaning from instructional messages, including oral, written, and graphic communication.*

- Explain why a wiki-style link is untyped and a knowledge-graph edge is typed, and why types make a graph easier to query.
- Describe how a folder, a tag and a link each help someone find a note again.
- Explain how a Cypher query and a GQL query express the same graph pattern, and where the two differ.
- Explain reification problems: why attaching a date or source to a link takes extra statements in RDF but is a property on an edge in a labeled property graph.
- Explain how a typed object, such as a Tana or Anytype Type, differs from a tagged Markdown note.
- Explain how a decision record, a decision history and a decision prediction differ, and why each depends on the one before it.
- Explain why a decision stored as a typed note is easier to find and query than a decision buried in a meeting summary.
- Explain the difference between a meeting transcript and a summary, and why action items and decisions are listed separately.
- Explain why personal agents make centralized, connected notes more important, and why a graph helps coordinate the work of many agents.
- Explain why many agents may read a PKG while only one writes to it at a time.
- Explain how source-grounded chat differs from a general chat assistant and from an agent memory graph.
- Explain how an LLM-maintained wiki differs from a human-maintained vault.
- Summarize the difference between a metadata registry and a repository.
- Explain the tension between free-form note capture and the consistency an organization wants.
- Interpret an adoption claim, such as a user count, and explain why it does not show how people use a tool.

### Apply
*Carrying out or using a procedure in a given situation.*

- Convert a spreadsheet of nodes and edges into linked Markdown notes with typed metadata.
- Import notes from one tool into another and check the result for broken links, duplicates and lost aliases.
- Write simple Cypher and GQL queries over a small PKG to find a note's links, the notes that link to it, and notes two links away.
- Map a small PKG into a labeled property graph, and load it into a graph database.
- Set up an agent to read a note vault through MCP, and record what it can and cannot see.
- Write a source-graded evidence table for a claim about a note-taking tool.
- Write a decision record from a meeting transcript and link it to the people, the project and the notes it relied on.
- Build a small decision history by linking records with supersedes and based-on relations, and query it for the decisions that depended on one that was reversed.
- Turn a short meeting transcript into a summary, a list of action items with owners and due dates, and a list of decisions, and file them as linked notes.
- Export a vault or workspace from one tool, and record what a second tool can and cannot import.

### Analyze
*Breaking material into constituent parts and determining how the parts relate to one another and to an overall structure or purpose.*

- Compare Obsidian, Roam Research, Notion and at least two newer tools by data model, link type, openness of format, sharing and AI access.
- Distinguish which findings of a small qualitative study can generalize and which cannot.
- Trace how a feature, such as typed properties or agent access, changed what a PKG can be used for between 2022 and 2026.
- Choose which graph pattern, written in Cypher or GQL, answers a question about a vault, such as which notes have no links or which decisions depend on a reversed one.
- Trace a chain of decisions in a history to find which earlier decisions a current one depends on, and which later ones it affects.
- Identify what a decision history is missing, such as rationale or outcomes, that would block a decision prediction.
- Compare how two meeting notetakers turn the same transcript into notes, and identify which outputs each one produces.
- Sort a set of tools into the four patterns of typed objects, source-grounded chat, meeting capture and agent memory graphs, and explain the sorting.
- Break down a vendor release note into what is a feature, what is a claim and what is a plan.
- Identify where a PKG-to-EKG integration is likely to lose information, and why.

### Evaluate
*Making judgments based on criteria and standards through checking and critiquing.*

- Judge the strength of a source for a claim about PKG practice, using the three evidence grades.
- Critique a claim from the 2022 article against the evidence now available, and decide whether it holds, needs revision or is out of date.
- Assess an autocomplete or NLP feature against its acceptance rate, response time and cost.
- Evaluate whether a tool's access controls meet an organization's requirements for sharing part of a personal graph.
- Judge whether a decision prediction can be trusted, using the size of the history, how often the predicted choice occurs in it, and how the prediction was tested.
- Weigh the privacy and fairness risks of predicting decisions that concern people.
- Check an AI meeting summary against its transcript, and find missing or invented action items and decisions.
- Judge whether recording a meeting needs the consent of the attendees, and what an employer policy must say.
- Weigh the privacy risk of sending note content to an external AI service against the benefit.
- Assess the risk that a tool or service shuts down, and judge whether a given graph could be exported in time.

### Create
*Putting elements together to form a coherent or functional whole; reorganizing elements into a new pattern or structure.*

- Design a typed-link convention for a personal vault, and document it so that another person or an agent can follow it.
- Design a small library of reusable Cypher and GQL queries for a personal knowledge graph, with a short note on what each one answers.
- Design a decision-record template with typed links, and document it so that a person or an agent can fill it in consistently.
- Prototype a decision prediction from a small decision history, and report where it fails and why.
- Design a meeting-to-notes workflow that routes action items, decisions and follow-ups into a personal knowledge graph, with a human check before anything is shared.
- Design a small study, with a survey or interview protocol, of how a specific group uses a PKG tool.
- Produce an integration plan that connects many personal graphs to an enterprise knowledge graph, with roles, permissions and a metrics plan.
- Build a working prototype that connects a vault to an agent and reports which of its answers are grounded in notes.
- Design a set of personal agent roles for a PKG, stating what each may read, how proposed changes reach the single writer, and where a person must approve.
- **Capstone project ideas:** (1) a literature and source review, with grades, of how people use a PKG tool; (2) a typed-link vault and a one-page guide for it; (3) an integration proposal for a department of 200 people; (4) a replication of the Obsidian case study with a different group of users; (5) a decision history for a real team, with a decision-record template, at least 20 linked records and a tested prediction; (6) a comparison study of two meeting notetakers on the same recorded meeting; (7) a tool-continuity plan that shows how a vault would be moved if its service shut down.

---
title: Personal Knowledge Graphs FAQ
description: Frequently asked questions about personal knowledge graphs, the course, its concepts, tools, AI agents, evidence and enterprise integration
---

# Personal Knowledge Graphs FAQ

Answers to common questions about this book and its subject. Tool facts are as of December 2026. Each answer links to the page that covers the topic in more depth.

## Getting Started Questions

### What is this course about?

This course is about storing what you know as connected notes. A **personal knowledge graph** (PKG) treats each idea as a vertex and each link between ideas as an edge, so your notes can be browsed, searched and queried as a network.

It also asks why tools changed between 2022 and 2026, and what that means for data privacy, data ownership and knowledge sharing at work.

The book covers note-taking methods, graph foundations, property graph queries, open formats, current tools, AI agents, meeting notetakers, decision records, evidence about practice and enterprise integration. It teaches you to build a small graph, query it, judge claims about tools and plan how personal graphs can connect to a shared one. The [course description](course-description.md) lists every topic and learning outcome.

### Who is this course for?

It is for professional development and for upper-level undergraduate or graduate students. Typical readers are knowledge workers, researchers, students, writers, solution architects, developers and knowledge managers.

Each of these readers is a knowledge worker: someone whose main output depends on finding, combining and creating knowledge.

**Example:** a solution architect who wants design decisions to stay findable a year later, or a graduate student who wants reading notes that connect across papers, would both fit. So would a knowledge manager planning how a department's notes could feed a company knowledge graph. See the [course description](course-description.md).

### What do I need to know before I start?

You should be comfortable reading and writing Markdown and have a general idea of what a database is. No experience with graph databases, RDF or machine learning is assumed. Having used a note tool such as Obsidian, Roam Research or Notion helps but is not required.

If Markdown is new to you, it takes only a few minutes to learn the basics: `#` starts a heading, `-` starts a list item and double asterisks make text bold. [Chapter 6](chapters/06-open-formats-storage/index.md) explains Markdown and frontmatter.

### What will I be able to do after finishing the book?

You will be able to define a personal knowledge graph in both of its meanings, write simple queries in Cypher and GQL, move notes between tools and check what was lost, set up an agent to read a note vault, write linked decision records and grade the evidence behind a claim.

You will also practice data import and data export between tools, and design a study protocol of your own.

**Example:** you could take a meeting transcript, produce a summary with action items and decisions, file them as linked notes and later ask which decisions depend on one that was reversed. The full list of outcomes, arranged by Bloom's Taxonomy, is in the [course description](course-description.md).

### How is the book organized?

The book has 20 chapters that follow concept dependencies, so each idea is introduced before it is used. Roughly, they move from note-taking and graph foundations (chapters 1 to 5), through formats, tools and integration services (6 to 11), to AI agents, meetings and decisions (12 to 15), and finally evidence, organizations and practice projects (16 to 20).

Each chapter has content, a quiz and annotated references. Interactive MicroSims, a glossary and appendices on tools and integration sit alongside. Start at the [list of chapters](chapters/index.md).

### Do I need a particular note-taking tool?

No. The ideas in this book apply to any tool that lets you write notes and link them. Obsidian, Roam Research, Notion, Tana, Capacities, Anytype and NotebookLM appear as case material, not as recommendations, and the book does not rank them or compare prices.

**Example:** you can do most exercises with a folder of Markdown files and a text editor, adding links written as `[[Note title]]`. A tool that computes backlinks and draws a graph view makes exploring more comfortable. See [Chapter 8](chapters/08-obsidian-roam-notion/index.md) for a comparison by data model, link type and openness.

### What is a MicroSim?

A MicroSim is a small interactive simulation that focuses on one concept. You change an input, such as a filter, a link type or a set of records, and watch what happens. MicroSims in this book include a graph pattern matcher, a meeting summary verifier, a source grading sorter and a pilot return calculator.

**Example:** the edge property versus reification MicroSim lets you see how one dated link looks in a property graph and in RDF. Browse them all in the [list of MicroSims](sims/index.md).

### How long does the course take, and how hard is it?

The book does not set a fixed schedule. It is long: 20 chapters, each with a quiz, plus MicroSims and practice projects. A reader who studies one or two chapters a week could use it as a semester course; a working professional might read only the chapters that answer a current problem.

The difficulty is moderate. The hardest material for most readers is likely to be graph queries, reification and evaluating predictions. None of it needs advanced mathematics. The [list of chapters](chapters/index.md) shows the order.

### Where should I start if I only care about one topic?

Read [Chapter 1](chapters/01-foundations-of-pkm/index.md) for the vocabulary, then follow your interest:

- **Querying notes:** [Chapter 3](chapters/03-graph-foundations/index.md) and [Chapter 5](chapters/05-property-graphs-queries/index.md)
- **AI and agents:** [Chapter 12](chapters/12-llms-agents-mcp/index.md) and [Chapter 13](chapters/13-agent-access-llm-wiki/index.md)
- **Meetings and decisions:** [Chapter 14](chapters/14-ai-meeting-notetakers/index.md) and [Chapter 15](chapters/15-decision-records/index.md)
- **Organizations:** [Chapter 18](chapters/18-km-programs-change/index.md) and [Chapter 19](chapters/19-enterprise-integration/index.md)

Each chapter lists the chapters it builds on, so you can step back if a term is unfamiliar.

### What is the learning graph?

The learning graph is a map of the course's concepts and the order in which they depend on one another. An arrow from one concept to another means you need one before the other makes sense. It is a directed acyclic graph, so no concept can depend on itself through a chain.

**Example:** you need to understand a vertex and an edge before a path, and a path before a shortest path. The book uses this structure to order its chapters and to decide which ideas need the most explanation. Explore it in the [learning graph viewer](sims/graph-viewer/index.md).

### How do I check that I have understood a chapter?

Each chapter has a quiz and a set of key takeaways. Try the takeaways first: cover the page and explain each one aloud with your own example. Then take the quiz. Finally, apply the idea to your own notes, which is the strongest test.

**Example:** after the graph foundations chapter, draw five of your notes as vertices, label each edge, and write one question the labels answer that unlabeled links cannot. [Chapter 20](chapters/20-practice-capstone/index.md) gives larger projects with criteria for judging them.

### Is there a capstone project?

Yes. The capstone is one substantial piece of work that draws together at least three strands of the book and ends in something others can inspect. Options include a graded source review of how people use a PKG tool, a typed-link vault with a one-page guide, an integration proposal for a department of 200 people, a replication of a study of Obsidian users, a decision history with a tested prediction, a comparison of two meeting notetakers and a tool continuity plan.

Smaller practice projects lead up to it, including a note quality review, a starter vault, an interview protocol, an integration plan, a prototype and a source-graded evidence table.

Submissions are checked for graded evidence, recorded decisions, consent and honesty about what did not work. See [Chapter 20](chapters/20-practice-capstone/index.md).

## Core Concepts

### What is a personal knowledge graph?

A **personal knowledge graph** is a knowledge graph that records what matters to one person and is controlled by that person. Its vertices stand for things such as people, concepts, projects and sources, and its edges say how they are related.

**Example:** the statements "Sam owns the order API" and "the order API reads the orders table" form a small graph with three vertices and two edges.

It grows out of a personal knowledge base, the collection of notes you maintain, with the connections treated as data.

In everyday use, the term usually means a linked-note vault. In research it means something narrower. [Chapter 4](chapters/04-knowledge-graphs/index.md) keeps the two apart.

### What are the two meanings of PKG?

In **information-retrieval research**, a 2019 position paper by Balog and Kenter proposed a PKG as a structured resource about entities personally related to a user, such as family, devices or a regular restaurant. Its purpose is to let an assistant personalize what it does, and software mostly builds it.

In **note-taking practice**, a PKG is the linked-note vault a person builds by hand to think, remember and write.

The research version has a spiderweb shape, a user-centered graph with the person at the middle, which a hand-built vault usually lacks.

**Example:** "book my usual table" is a research-style question; "what did I decide about caching?" is a note-taking question. The two fields have met less than you might expect. See [Chapter 4](chapters/04-knowledge-graphs/index.md).

### What is personal knowledge management?

**Personal knowledge management** (PKM) is the set of habits and tools you use to collect, organize, connect and reuse what you learn. It can be seen as a cycle: capture, organize, connect, retrieve and use, where using knowledge produces new things to capture.

It responds to information overload, when more relevant-looking material arrives than you can evaluate. Older images of the same wish include Vannevar Bush's Memex, the extended mind thesis and the popular phrase second brain.

It differs from personal information management (PIM), which handles items such as email, files and calendar entries. PIM asks "where is the thing?" PKM asks "what do I understand, and how does it connect?" [Chapter 1](chapters/01-foundations-of-pkm/index.md) introduces both.

### What is the difference between data, information and knowledge?

**Data** are recorded symbols without an assigned meaning. **Information** is data placed in context. **Knowledge** is information a person can use to explain, decide or act because it is connected to other things they understand.

**Example:** `42` is data. "The server room was 42 °C at 03:00" is information. "The monthly power test stops cooling, so move the test or add a fan" is knowledge.

Some knowledge is explicit knowledge, written so others can read it. Tacit knowledge is used but not expressed, and a note system holds only what has been made explicit.

The difference lies mostly in the connections, which is why linking matters. See [Chapter 1](chapters/01-foundations-of-pkm/index.md).

### How do folders, tags and links help me find a note again?

A **folder** gives a note one location, so it helps when you remember where something belongs. A **tag** puts a note in one or more groups, so it helps when you want to filter by a facet. A **link** connects one note to another, so it helps when you remember a related thing and want to follow it to the thing you forgot.

A map of content, an index note that arranges links with commentary, gives another way in, and a daily note gives you somewhere to put something right now.

**Example:** a year after an incident you may not recall the project folder, but opening the note on the affected API and following its backlinks will likely find the report. They complement one another. See [Chapter 2](chapters/02-note-taking-methods/index.md).

### What is a backlink?

A **backlink** is the reverse view of a link: the list, shown on a note, of all the other notes that link to it. You do not write backlinks; the tool computes them from the links you did write.

**Example:** if an incident note, a meeting note and a design proposal each contain `[[Order API]]`, opening the Order API note shows all three, although you never edited it.

A bidirectional link is the name for a link that the tool lets you follow from both ends.

Backlinks let relationships be discovered from both ends. The stored link is still directed, which matters when notes move to another tool. See [Chapter 7](chapters/07-links-blocks-properties/index.md).

### What is an atomic note?

An **atomic note** holds exactly one idea, stated so that it can be understood and linked on its own. The quick test is the title: if you need "and" to name the note, it probably holds two ideas.

**Example:** "Reports should not run on the primary database" is atomic. "Database notes from Tuesday" is not, because a link to it does not say which point you meant.

How much goes into one note is called note granularity. An evergreen note goes further: it is atomic and revised over a long time.

Smaller notes make more precise links but need more titles and connections. See [Chapter 2](chapters/02-note-taking-methods/index.md).

### What is a knowledge graph?

A **knowledge graph** is a graph whose vertices stand for entities, whose edges stand for meaningful relationships and in which both carry enough description for a person or program to interpret them. Its vertices refer to real things, its edges state something that can be true or false, and the meaning is recorded in the data and not only in someone's head.

Each thing of a given entity type, such as Vendor, is an instance of it, described by attributes and connected by relationships.

**Example:** `(Vendor B) -[fails]-> (EU data residency)` lets a program answer why Vendor B was rejected. A whiteboard sketch with unlabeled arrows does not. See [Chapter 4](chapters/04-knowledge-graphs/index.md).

### Why is a wiki link untyped while a knowledge graph edge is typed?

A **wiki link** such as `[[EU data residency]]` records only that two notes are connected. The reason lives in the surrounding sentence, which software cannot reliably read. A **typed edge** names the kind of relationship, such as `fails` or `owns`, as part of the data.

**Example:** in frontmatter, `fails: "[[EU data residency]]"` turns a link into a typed one. You can then ask which vendors fail that requirement, not merely which notes mention it.

An untyped link is never wrong about the kind of relationship, because it claims nothing.

Types make queries precise but require a choice at writing time. See [Chapter 4](chapters/04-knowledge-graphs/index.md).

### What is a labeled property graph?

A **labeled property graph** is a graph in which vertices carry labels and properties, and edges have a direction, a type and their own properties. A property is a key and a value.

**Example:** `(:Person {name: 'Sam'})-[:OWNS {since: '2025-03-01'}]->(:System {name: 'Order API'})` records who owns what and since when. The date sits on the edge itself.

This book uses property graphs for querying because facts about links are common in personal notes. See [Chapter 5](chapters/05-property-graphs-queries/index.md).

### What is GQL, and how does it relate to Cypher?

**GQL**, the Graph Query Language, is an international standard, ISO/IEC 39075, published in 2024. **Cypher** is a query language that began with the Neo4j database and is supported by several other products. GQL follows the same pattern-matching style, so a simple `MATCH ... RETURN` query often looks the same in both.

They differ in places.

Both rely on graph pattern matching: you draw the shape you want and the database finds every place it occurs. A shortest path query is one example, and saving useful queries builds a query library.

**Example:** Cypher creates data with `CREATE` while GQL uses `INSERT`, and "exactly two links away" is written `-[:LINKS_TO*2]->` in Cypher and `-[:LINKS_TO]->{2}` in GQL. See [Chapter 5](chapters/05-property-graphs-queries/index.md).

### What are the reification problems?

**Reification** means treating a statement as a thing so that you can say something about it. In plain RDF a statement is a bare triple with no identity, so recording the date of a link needs extra statements that describe it. The problems are more data per fact, harder queries, harder reading and the risk that the description and the original drift apart.

In triple terms, the subject predicate object form has no slot for a fact about the statement itself, which is the heart of the RDF versus property graph choice.

**Example:** "D12 supersedes D7, recorded on 1 September" takes six triples with standard reification, and one edge with a property in a property graph. This is the main reason the course does not build on RDF. See [Chapter 5](chapters/05-property-graphs-queries/index.md).

### What is Markdown, and why does it matter for a PKG?

**Markdown** is a lightweight way of adding structure to plain text using ordinary punctuation. It matters because the files stay readable in any text editor and by many programs, so your notes do not depend on one vendor.

**Example:** `## Cause` makes a heading and `- Add an alert` makes a list item, and both remain readable even as raw text.

A web clipper can save web pages as Markdown, keeping the source address and date, so you have a copy if the page changes.

Markdown is not a single standard. Tools add extensions such as wiki links, callouts and embedded queries, and those may lose their behavior when moved. See [Chapter 6](chapters/06-open-formats-storage/index.md).

### What is local-first software?

**Local-first software** keeps the primary copy of your data on your own devices, works fully offline and adds syncing and collaboration on top. It contrasts with cloud storage, where the authoritative copy is on a provider's servers.

**Example:** Obsidian stores notes as local Markdown files, and Anytype describes itself as local-first and end-to-end encrypted.

Encryption protects synced data, and version history lets you restore an earlier state, but you still need a separate backup.

Local files survive a company closing, but backup becomes your job. Sync is not backup: a deletion can sync to every device. See [Chapter 6](chapters/06-open-formats-storage/index.md).

### How is a typed object different from a tagged Markdown note?

A **typed object** belongs to a declared category that defines its expected fields. A tagged note only carries a label, and its fields exist by convention or template.

**Example:** a note tagged `#person` with no role looks complete. A Person object in a typed-object tool shows the missing role as an empty slot.

A design in which every item is an object of some type is called object-based notes.

Types make queries dependable, but type definitions may not survive export, which ties your meaning more closely to one product. Tana, Capacities, Anytype and Heptabase offer typed objects or typed tags. See [Chapter 7](chapters/07-links-blocks-properties/index.md).

### What is an AI agent, and how is it different from an AI assistant?

An **AI assistant** wraps a language model in a conversation and answers you. An **AI agent** uses a model to pursue a goal over several steps, choosing tools, looking at results and deciding what to do next. In short, an assistant answers and an agent acts.

The mechanism is tool calling: the model asks for a described function to be run and reads the result.

**Example:** asked what was decided about a reporting job, an agent might search your vault, open a decision note, follow its link to a proposal and then answer. What it can do is bounded by its tools and permissions. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### What is the Model Context Protocol?

The **Model Context Protocol** (MCP) is an open standard, introduced by Anthropic in November 2024, for connecting AI applications to data sources and tools. The application contains an MCP client; an MCP server exposes operations on a source such as your notes.

**Example:** a server offering only `search_notes` and `read_note` cannot delete anything, whatever the model asks.

You can bring your own agent to a tool through an MCP server, a command-line interface or plain files.

The server therefore defines the boundary of agent access. Files, command-line tools and URI schemes are other routes to notes. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### What is retrieval-augmented generation?

**Retrieval-augmented generation** (RAG) first retrieves relevant material and then asks a language model to write an answer from it. A typical version splits notes into pieces, computes an embedding for each, finds the pieces closest to your question and places them in the prompt.

**Example:** "why did the checkout slow down?" can retrieve a note saying that a nightly report locks the orders table, although the two share no words.

Source-grounded chat is a related design in which you choose the sources and the assistant attributes its statements to them.

Grounding answers in sources lets you check them, but does not remove hallucination. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### What is an LLM wiki?

An **LLM wiki** is a pattern, described by Andrej Karpathy in April 2026, in which a language model writes and cross-links a set of Markdown pages for you. It has immutable **raw sources**, the wiki the model writes and a **schema** of rules. It is maintained by three operations: ingest, query and lint.

**Example:** you drop an incident review into `raw/`; the agent writes a summary page and updates the pages it affects.

An ingest operation adds a source, a query operation answers a question and a lint operation checks for contradictions and stale claims. An index file and a log file help both agent and person navigate. The wiki schema holds the rules.

You supply sources and questions; the model does the linking. The main risk is unnoticed errors that compound. See [Chapter 13](chapters/13-agent-access-llm-wiki/index.md).

### How do a decision record, a decision history and a decision prediction differ?

A **decision record** is a note about one decision: context, options considered, choice, rationale, owner, date, status and outcome. A **decision history** is the linked set of records over time, with relations such as `supersedes`, `based_on` and `affects`. A **decision prediction** uses a history to estimate a new decision or its outcome.

Each depends on the one before.

A decision log is simpler than a history: a dated list. A superseding link replaces an old decision without erasing it, and a decision timeline shows the order of events.

**Example:** without recorded rationales there is nothing to link meaningfully, and without recorded outcomes there is nothing to predict outcomes from. See [Chapter 15](chapters/15-decision-records/index.md).

### What does an AI meeting notetaker produce?

A notetaker converts speech into a **transcript** and, from it, can produce a narrative or structured summary, action items with owners and due dates, decisions, open questions, follow-up drafts, pre-meeting briefs and a searchable archive.

**Example:** from "Could we run it on a read replica? Yes, I'll set it up by the 19th," a tool might record a decision and an action item with that date.

Meeting transcription is automatic but imperfect, and bot-free capture records from a participant's own device.

The transcript is the evidence behind the other outputs. A tool that supplies a date nobody stated has invented it. See [Chapter 14](chapters/14-ai-meeting-notetakers/index.md).

### What are the three evidence grades?

The book grades a claim and its source as **primary**, **secondary** or **unverified**. A primary source comes from the party making the claim and was read directly. A secondary source is a third party reporting it and naming the origin, or a case where the original was not read. An unverified claim has no traceable source.

**Example:** an official changelog saying a kanban view shipped is primary for that fact. A newsletter saying another vendor announced a feature is secondary.

A vendor claim is primary for what the vendor says, but interested about how good the product is. A preprint has not yet had peer review.

The grade measures distance from the origin, not truth. See [Chapter 16](chapters/16-evidence-source-grading/index.md).

### What is an enterprise knowledge graph, and how does a PKG differ?

An **enterprise knowledge graph** records what matters to a whole organization, such as customers, products, systems, people and terms. It draws on many sources and is governed by named people. A PKG is controlled by one person, has few rules and is private by default.

**Example:** a misspelled system name in your vault confuses you briefly; the same error in an enterprise graph can give wrong answers in many applications.

Enterprise integration connects the organization's other systems to it, and enterprise search can use it while respecting permissions.

Connecting them without losing the speed of one or the consistency of the other is the subject of [Chapter 19](chapters/19-enterprise-integration/index.md).

### How do the core ideas of the book build on one another?

Data becomes knowledge through connection. Notes are captured and linked, and linked notes form a graph. Adding types and properties turns that graph into a knowledge graph that can be queried. Open formats keep it portable. Agents and language models read and extend it. Decision records give it history, and integration connects it to an organization.

**Example:** a meeting sentence becomes a typed decision note, which links to a system, which a query or an agent can find months later. Follow the order in the [list of chapters](chapters/index.md).

## Technical Detail Questions

### What are a vertex and an edge?

A **vertex**, also called a node, is one of the things in a graph, such as a note about a person or project. An **edge** is a connection between two vertices. A **directed edge** has a start and an end; an **undirected edge** records a symmetric relationship.

**Example:** "Sam owns the Order API" is a directed edge from Sam to the API. "Ana and Sam work together" is symmetric.

A group of vertices all reachable from one another, and from nothing outside, is a connected component.

An edge label says what kind of connection it is. See [Chapter 3](chapters/03-graph-foundations/index.md).

### What do path, neighbor and degree mean?

A **path** is a sequence of vertices in which each consecutive pair is joined by an edge; its length counts the edges. A **neighbor** is a vertex one edge away. The **degree** of a vertex is the number of edges touching it.

**Example:** in `Sam -> Order API -> Orders table`, the path has length 2, the API is a neighbor of both ends and has degree 2.

A hierarchy allows one parent per item, a network allows any connection and a directed acyclic graph has direction but no cycles.

A note with degree 0 is an **orphan note**; a note with unusually many links is a **hub note**. See [Chapter 3](chapters/03-graph-foundations/index.md).

### What is the difference between a registry and a repository?

A **knowledge repository** holds the content itself, such as documents, notes or records. A **knowledge registry** holds descriptions about items: names, definitions, types, owners and locations. A library catalog is a registry and the shelves are a repository.

**Example:** a company glossary with a steward for each term is a registry; a folder of Markdown notes is a repository.

A registry is usually small, curated and changed through review; a repository is large and changes constantly. See [Registry versus Repository](concepts/registry-vs-repository.md).

### What is provenance?

**Provenance** is the record of where a piece of knowledge came from: who asserted it, when, from which source and by what process. It lets you check a claim, choose between conflicting claims and find what else to re-examine when a source proves wrong.

**Example:** adding `asserted_by`, `asserted_on` and `source` properties to a note takes seconds.

As AI tools write into notes, it is also worth recording whether a person or a model wrote a statement and whether a person checked it. See [Chapter 4](chapters/04-knowledge-graphs/index.md).

### What is frontmatter?

**Frontmatter** is a block of metadata at the very top of a text file, set off by lines of three hyphens. It is usually written in YAML as `key: value` lines, and it is where a Markdown note keeps its properties.

**Example:**

```yaml
---
type: decision
status: accepted
date: 2026-06-12
---
```

JSON is a stricter alternative used for program-to-program exchange, and JSON Canvas uses it to store a hand-arranged canvas.

With these fields a database view or script can list every accepted decision by date without reading any note body. See [Chapter 6](chapters/06-open-formats-storage/index.md).

### What is the difference between a controlled vocabulary, a taxonomy and an ontology?

A **controlled vocabulary** is an agreed list of terms. A **taxonomy** arranges such terms from broader to narrower. A **thesaurus** adds synonym and related-term links. An **ontology** defines classes, allowed relationships and logical rules precisely enough for software to infer new facts.

**Example:** replacing `#meeting`, `#meetings` and `#mtg` with one tag is a controlled vocabulary.

Vocabulary reuse means adopting terms others have defined, for instance from Schema.org or Wikidata.

Each step adds meaning and maintenance, so use the lightest structure that answers your questions. See [Chapter 4](chapters/04-knowledge-graphs/index.md).

### What are RDF, triples and SKOS?

**RDF**, the Resource Description Framework, stores facts as **triples** of subject, predicate and object, identified by URIs. A set of triples forms an RDF graph. **SKOS** is a standard built on RDF for glossaries, thesauri and taxonomies.

**Example:** `ex:SamRivera ex:owns ex:OrderAPI .` is one triple.

These ideas come from the Semantic Web vision and its Linked Data practice. A namespace prefix such as `ex:` shortens URIs, and a triple store is a database for triples.

RDF suits publishing and merging shared reference data. It belongs to the legacy Semantic Web stack, along with OWL and SPARQL, which this book covers only as background. See [Chapter 5](chapters/05-property-graphs-queries/index.md).

### What are blocks, block references and transclusion?

A **block** is a unit smaller than a page, such as a paragraph or list item, that a tool treats as an object. A **block reference** links to one block. **Transclusion** displays a note or block inside another by reference, without copying it.

**Example:** a rule written once can be transcluded into a design document and an onboarding note, so editing the source updates both.

Editors built this way are often an outline, and Roam Research popularized the block-based graph.

The catch is portability: a tool without transclusion may show only the link syntax. See [Chapter 7](chapters/07-links-blocks-properties/index.md).

### What is a database view?

A **database view** presents many notes as records in a table, list, calendar or board, filtered and sorted by their property fields. The view stores the question, not a copy of the data.

**Example:** a view filtered to `status = accepted` and sorted by date picks up a new accepted decision without anyone editing the view.

A query block is similar: a query written inside a note that shows its results in place.

Obsidian calls its database views **Bases**, and Notion databases offer similar views. A kanban view shows records as cards in columns by one property. See [Chapter 7](chapters/07-links-blocks-properties/index.md).

### What are embeddings and semantic search?

An **embedding** is a list of numbers representing a piece of text, arranged so that texts with similar meanings get nearby numbers. **Semantic search** compares the embedding of your query with stored embeddings and returns the closest.

**Example:** a search for a slow checkout can find a note about an order API timing out.

Semantic search is good at paraphrase and weak at exact strings. Use keyword search for error codes, part numbers and initials. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### What is a context window?

The **context window** is the maximum amount of text, measured in tokens, that a language model can consider at once. It must hold the instructions, supplied material, conversation so far and reply.

**Example:** with a window of 100,000 tokens, 3,000 for instructions and about 800 per note, roughly 120 notes could fit before leaving room for conversation and answer.

A large vault does not fit, and a relevant sentence can get too little weight among much material, so selection matters. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### What is a temporal knowledge graph?

A **temporal knowledge graph** records when each fact holds. Each relationship carries a period of validity, so a new fact can end an old one without erasing it.

**Example:** Sam owns an API from March 2025 to September 2026 and Ana owns it from October 2026. "Who owns it now?" and "who owned it during the June incident?" then have different, correct answers.

Such graphs are one basis for agent memory, the information an AI system keeps across conversations. See [Chapter 13](chapters/13-agent-access-llm-wiki/index.md).

### What are named entity recognition and entity linking?

**Named entity recognition** finds spans of text that name things and gives each a category such as person, project or location. **Entity linking** then decides which particular entity each span refers to, matching it to a note or registry entry.

**Example:** in "Ana asked whether Atlas can move to Dublin," recognition marks Atlas as a project or product, and linking connects it to the note "Project Atlas" and not to a book of maps.

Aliases and neighbors in your graph help linking choose well. See [Chapter 10](chapters/10-apis-nlp-autocomplete/index.md).

### What are an API, a webhook and a plugin?

An **API** is a defined way for one program to request data or actions from another. A **webhook** reverses the direction: a service calls you when something happens. A **plugin** runs inside an application to extend it.

**Example:** a script reads notes through a REST API; a webhook tells your pipeline that a meeting has finished; a plugin adds a new view to your editor.

A REST API is a common web service style, and a local API is served from your own computer.

A plugin usually inherits the application's access to your files, so install with care. See [Chapter 10](chapters/10-apis-nlp-autocomplete/index.md).

### What is the difference between authentication and authorization?

**Authentication** establishes who you are, using a password, hardware key or single sign-on. **Authorization** decides what that identity may do. Together they form access control.

**Example:** signing in proves you are Ana; a rule that Ana may read but not edit the incident notes is authorization.

Follow least privilege, make revocation cover accounts, links and tokens, and keep an audit log of who accessed what.

Both apply to programs as well as people: an agent is a user of your notes and needs a role. Role-based access control grants permissions to roles, not individuals. See [Chapter 11](chapters/11-security-privacy-ownership/index.md).

### What is a canonical entity?

A **canonical entity** is the single agreed record that stands for a real-world thing, with a stable identifier that other records point to. It draws on **master data**, the core shared data about people, products, systems and locations.

**Example:** "Order API", "orders service" and "OAPI" in three vaults can all carry a `canonical:` property pointing to the same identifier.

Data stewardship keeps these records accurate, under governance that says who may define and change them.

Authors keep their own wording while the shared graph knows which system is meant. See [Chapter 19](chapters/19-enterprise-integration/index.md).

## Common Challenge Questions

### Why does my graph view look like a tangle that tells me nothing?

A graph view is drawn from your links, and position in it usually carries no meaning. With many notes and untyped links, everything looks related to everything.

Try narrowing the question. Show the local graph around one note to depth 1 or 2, filter by tag or folder, or write a query instead of looking at a picture.

Also look for a hub note, such as a general meetings page, that connects unrelated things.

**Example:** "which systems have no owner?" is answered in a line by a query and is nearly impossible to see in a full graph. Use the view to spot orphans, clusters and bridges. See [Chapter 3](chapters/03-graph-foundations/index.md).

### Why do I have several notes about the same thing?

This happens when one thing has several names, such as `Ana`, `Ana Silva` and `Silva, Ana`. Each becomes its own vertex, so each looks less connected than the real person.

Fix it in three steps. Pick one title, add the other names as **aliases**, and merge the duplicates, checking that links still resolve. Then prevent recurrence with a naming convention and by reading the autocomplete list before creating a link.

The general task is entity resolution, and duplicate detection finds the candidates.

**Example:** "Order API" and "order-api" normalize to the same string and are good merge candidates, but let a person confirm. See [Chapter 9](chapters/09-import-export-mapping/index.md).

### My inbox keeps filling up. What should I do?

First lower what goes in, then make processing routine. Set a regular time, perhaps in a weekly review, and give each item one of a few fates: delete it, turn it into a literature or permanent note and link it, move it to its project or make it a dated task.

**Example:** "EU residency kills vendor B?" becomes a note saying who raised it, which regulation was meant and what is still uncertain.

This is inbox processing. A fleeting note is meant to be processed and discarded, while a permanent note is kept and linked.

Deleting is a success, not a failure. If many items never get processed, you are probably capturing things you do not need. See [Chapter 2](chapters/02-note-taking-methods/index.md).

### Should a fact be a property or a link?

Ask whether you want to follow it. If the value is a thing with its own note, such as a person or system, make it a link. If it is a plain value such as a number, date or status, keep it a property.

**Example:** `owner: Sam Rivera` is just a string, and Sam's note shows nothing about it. `owner: "[[Sam Rivera]]"` creates a connection that appears as a backlink. `tier: 1` should stay a plain value.

A note template can list which properties and which links each note type expects.

Cities are a judgment call: link them if you will ask who else is there. See [Chapter 3](chapters/03-graph-foundations/index.md).

### I switched tools and my links broke. What went wrong?

The usual causes are that targets were renamed or left behind, the new tool reads a different link syntax, or relationships were exported as plain text. Block references and embedded queries often lose their behavior even when the words survive.

To diagnose, count notes, links and attachments before and after, list unresolved links, and open a sample by hand.

This is a test of link integrity. Look for a broken link and also for one that now resolves to the wrong note. A written data mapping and schema mapping, made before conversion, prevent many losses.

**Example:** a round trip showing 200 notes before and after can still hide 38 lost links and every alias. Compare more than the note count. See [Chapter 9](chapters/09-import-export-mapping/index.md).

### Why does my AI agent give incomplete or wrong answers about my notes?

Check five things in order: could it **access** the right notes, did it **retrieve** them, did they **fit** in the context window, do the notes actually **say** what you need, and only then did the model **reason** well.

**Example:** a decision recorded only in a note titled "Misc, June" may never be retrieved, so the agent reports the matter as still pending.

Clear titles, note types and links help at almost every step. An instruction to say "not stated" instead of guessing also helps. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### How can I tell whether an AI meeting summary is wrong?

Compare it with the transcript and look for four faults: a **missing item**, an **invented item**, a **wrong attribution** and **changed certainty**, where a maybe becomes a yes.

Work in two passes. For each decision and action item, find the line that supports it, which catches inventions. Then skim the transcript for commitments and questions that no item covers, which catches omissions.

**Example:** if the transcript gives no date for Sam's note to finance, "Sam will send it by Friday" is invented. See [Chapter 14](chapters/14-ai-meeting-notetakers/index.md).

### An agent changed my notes in ways I did not expect. How do I recover and prevent it?

This is **edit corruption**: text truncated, frontmatter that no longer parses, block identifiers lost or meaning quietly changed. To recover, restore from version history or a snapshot and compare before and after.

To prevent it, use three defenses together: make changes reversible, make them visible by reviewing differences, and check mechanically that frontmatter parses, links resolve and no note lost most of its length.

**Example:** commit the vault to Git before each writing run. Grant the lowest write level that does the job. See [Chapter 13](chapters/13-agent-access-llm-wiki/index.md).

### Why is publishing a personal note to a team graph harder than copying it?

A note carries links, and each link raises a question. This is the **merge problem**: some targets already exist in the shared graph, some are private notes, some names are ambiguous and some titles reveal opinions you would not share.

**Example:** publishing a fix that links to a read replica, a private "month close" note, a person called Sam and a note on your doubts about a vendor needs four different decisions.

When sources then disagree, conflict resolution needs a stated rule for each property.

Show the author exactly what will leave before anything is sent. See [Chapter 19](chapters/19-enterprise-integration/index.md).

### A vendor reports millions of users. Does that show the tool works well?

No. Ask what was counted: downloads, accounts ever created, monthly active users or paying customers. Even a sound count shows that people took up the tool, not how they use it or whether it helps them.

This is the gap between **feature and adoption** and between adoption and benefit.

A user count estimate is often secondhand, and telemetry, the data software collects about its own use, raises consent questions.

**Example:** a changelog proves a feature shipped; it proves nothing about anyone using it. Trace the figure to its origin and grade it before repeating it. See [Chapter 16](chapters/16-evidence-source-grading/index.md).

### My note system is full but I still cannot find things. Why?

Retrieval was probably not planned at capture time. Search needs the words you will later think of, folders need you to remember the location, and links need you to have made them.

Test with real questions. Write five things you might need and try each route: the search field, the tag list, tags inside a note and links inside a note. These four routes come from a small study of seven Obsidian users.

A retrieval strategy is your plan for how you will find things; write notes to suit it.

**Example:** if "why did we reject vendor B?" fails, add the vendor's name to the title and link the decision to the requirement. See [Chapter 17](chapters/17-study-methods-retrieval/index.md).

## Best Practice Questions

### How should I write a note so that it is still useful later?

Give it a title that says what it is about, a body in your own words, a source if the content came from elsewhere and at least one connection. Write so that a reader without your memory of the moment can follow it.

**Example:** "db issue, check w/ Ana" will mean little in a month. "Reporting queries lock the orders table," with what happens, when and a link to the reporting job, will still make sense.

The extra minute is the trade between speed of capture and ease of reuse. See [Chapter 1](chapters/01-foundations-of-pkm/index.md).

### Which note-taking method should I use?

Choose by purpose. If you mainly need project material to stay findable, start with PARA folders and a naming convention. To develop ideas and write, use atomic permanent notes and links, as in a Zettelkasten. To remember what happened, use daily notes linked to people and projects. To memorize facts, use spaced repetition.

Progressive summarization adds highlights only to notes you return to, and a weekly review keeps the whole system honest.

Try one for a few weeks and watch for the failure that says to change: searches that return nothing, an inbox that never empties or notes nothing links to. Evidence does not show that one method is best for everyone. See [Chapter 2](chapters/02-note-taking-methods/index.md).

### How do I design a typed-link convention?

Start from the questions you want to ask. Choose a small set of link properties, state for each which note types it connects and how it reads as a sentence, and keep the whole thing to one page.

**Example:** `owns` goes from a Person to a System, `affects` from a Decision to a System and `supersedes` from a Decision to a Decision.

Test it by having someone else, or an agent, write ten notes using only your page, then check that your queries find them. See [Chapter 20](chapters/20-practice-capstone/index.md).

### When should I move notes into a graph database?

Move when your questions need several steps or filter on facts about links, and your note tool cannot answer them. For finding backlinks or listing notes with a property, the tool is usually enough.

**Example:** "which accepted decisions rest on a decision that was later superseded?" is a short graph query and tedious by hand.

A Markdown to LPG conversion maps files to vertices and links to edges; an ETL data pipeline can run it nightly.

Keep the Markdown files as the source and load the graph with a repeatable pipeline that uses `MERGE`, so a second run changes nothing. See [Chapter 9](chapters/09-import-export-mapping/index.md).

### How should I give an AI agent access to my notes?

Start read-only and limit it to the folders the task needs. Add append access for filing results, keep raw sources and private folders out of scope, take a snapshot before writing runs and require approval to delete, merge, rename or share. Record what changed.

Also remember that note content read by an agent may be sent to an outside AI service, so check the terms and any employer policy first.

Read-only access risks disclosure and wrong answers; agent write access adds silent damage. Keep a human in the loop where errors are hard to reverse.

**Example:** a meeting-summary agent needs to read project notes and add new ones, not delete anything. See [Chapter 13](chapters/13-agent-access-llm-wiki/index.md).

### How do I write a good agent instruction file?

State the structure of the folder, the conventions to follow and what the agent must not do. Be short and concrete. Put repeatable procedures, such as filing a meeting note, in a separate **agent skill**.

**Example:**

```markdown
# Rules for this vault
- One note per concept. Search before creating a note.
- Never rename or delete files without asking.
- Cite the source note for every claim.
```

An instruction file guides behavior but does not enforce it, so set real limits through permissions too. See [Chapter 12](chapters/12-llms-agents-mcp/index.md).

### How can I tell whether a tool would trap my data?

Ask two questions: can another program read the content, and can it also get the structure, meaning links, properties and relationships? Then run a round trip on a sample and list what was lost. Check attachments and dates too.

**Example:** an export that gives one Markdown file per page but turns database relations into plain text has preserved your words and discarded your graph.

Proprietary software can still use an open format, so judge the two separately. Two flat CSV files, one of nodes and one of edges, move a graph between many tools.

Vendor lock-in is a matter of what leaving would cost, not only whether an export button exists. See [Chapter 6](chapters/06-open-formats-storage/index.md).

### How do I plan for a tool shutting down?

Write a **tool continuity plan** while the tool still works. Inventory notes, attachments, links and automations; set how you export and how often; test an import into a named alternative; keep backups and practice a restore; decide what news triggers the move; and check that it fits within a short notice period.

This risk is real: the AI note app Mem announced in November 2026 that it will shut down on January 15, 2027.

Read the terms of service for the notice period and how deletion works, and confirm your export right.

**Example:** a two-month notice is enough only if your export has already been tested. See [Chapter 20](chapters/20-practice-capstone/index.md).

### When must I get consent to record a meeting, and what should I say?

Laws differ: some places require one participant's consent and others require everyone's, and calls cross borders. Good practice is to announce recording before it starts, say where the text goes including outside services, offer a real alternative, set retention and access, and not record what should not exist in writing.

Transcripts hold personally identifiable information, and an outside transcription service is a third-party processor. Ask about data residency and watch for data leakage through share links.

This applies to **bot-free capture** too, since nothing in the attendee list warns people. The book gives no legal advice; follow your employer's policy and ask someone qualified where stakes are high. See [Chapter 14](chapters/14-ai-meeting-notetakers/index.md).

### How do I judge whether an autocomplete feature is worth using?

Measure three things together: **suggestion acceptance rate** (accepted divided by shown), **response time** and **cost per request**. A high acceptance rate does not help if suggestions arrive too late, and a fast service that is usually ignored only interrupts.

**Example:** in the chapter's illustration, one service accepts 18 percent at 40 milliseconds and another 45 percent at 600 milliseconds. Neither is good enough as it stands.

Working targets of about 30 percent and 100 milliseconds are practitioner heuristics, not established thresholds. See [Chapter 10](chapters/10-apis-nlp-autocomplete/index.md).

### How should I separate work notes from personal notes?

Keep separate vaults or clearly separate areas so that the default is safe, let nothing flow to shared systems without an explicit action and do not index personal areas in enterprise search. Find out what your employment agreement and policy say about ownership and departure.

**Example:** a meeting note with a private reflection about a colleague should have the reflection moved to your private space before the note is shared.

Employer policy and intellectual property terms decide much of this, so read them before the first work note goes into a personal tool.

Possession of files is not the same as legal ownership. See [Chapter 19](chapters/19-enterprise-integration/index.md).

### How should a team start sharing knowledge from personal graphs?

Run a small pilot with one team, a real problem and a willing lead. Take a baseline, agree on a few outcome metrics, set a fixed period and write a stop rule in advance. Involve the team in choosing templates.

**Example:** eight operations staff write one linked note per incident for 12 weeks; the measure is minutes to find a prior fix, and the pilot stops if writing takes over an hour per person per week.

Expect each adoption barrier, such as fear of being judged on rough notes, and answer it with change management and a useful incentive. Without sharing, employee turnover takes tribal knowledge with it and knowledge silos persist.

Make the practice useful to the person doing the writing. See [Chapter 18](chapters/18-km-programs-change/index.md).

## Advanced Topic Questions

### How would I design an integration between many personal graphs and an enterprise knowledge graph?

Flow data in two directions, in order. First send official names, types and identifiers **to** writers, for example through autocomplete. Later let authors **publish by choice** a selected subgraph with provenance.

Your plan should cover the sponsor, roles and sharing permissions, canonical entities and their stewards, the data pipeline and what it never touches, the work and personal boundary, conflict rules, enterprise search filtered by permission and a pilot with a stop rule.

**Example:** a skeptical employee should find "what happens to my private notes?" answered in under a minute. See [Chapter 19](chapters/19-enterprise-integration/index.md).

### Can a small decision history predict future decisions?

Sometimes, weakly. A prediction must beat a **baseline** such as always guessing the most common answer, and must be tested on decisions that were not used to build it, ideally later ones, without information recorded after each decision.

**Example:** on 10 held-back "build or buy" decisions, a method scoring 8 against a baseline of 7 is ahead by one decision, which is very weak evidence.

Prediction evaluation on later records guards against leaked hindsight, and a prediction explanation can list the most similar past decisions.

Histories also record only what people wrote down. Predictions about people raise privacy and fairness risks, so give an explanation that a person can reject. See [Chapter 15](chapters/15-decision-records/index.md).

### When is RDF a better choice than a property graph?

RDF is attractive when you publish or merge data across organizations, because global URIs and shared vocabularies such as SKOS and Schema.org reduce translation. A property graph is attractive when you need facts on edges, such as dates, sources or confidence, and simple application queries.

**Example:** publishing a public glossary fits RDF and SKOS; recording when and why one decision replaced another fits a property graph.

Markdown to RDF conversion should build URIs from stable identifiers, not titles.

Extensions such as RDF-star address edge annotation but are outside this book. Choose from the questions you must answer. See [Chapter 5](chapters/05-property-graphs-queries/index.md).

### Should I let a language model maintain my knowledge base for me?

It depends on what you want from the notes. If you want a reference built from many sources, a model-maintained wiki can save much work. If writing is how you learn, handing it over removes much of that benefit.

A middle course keeps your own permanent notes human-written and lets the model maintain a separate, marked area built from immutable sources. Budget time for checking and run lint operations.

**Example:** an agent summarizes papers into `wiki/`, while your own conclusions stay in notes it can read but not edit. See [Chapter 13](chapters/13-agent-access-llm-wiki/index.md).

### How would I design a study of how a group uses a PKG tool?

Write the protocol before collecting data: the question, who will be studied, how they are chosen, what they will do, how data will be analyzed and how consent and privacy are handled. Match the design to the question: interviews for how and why, a survey for how common, a controlled study for cause.

**Example:** ask "show me the last note you went looking for" instead of "do you find your notes easily?", which invites a self-report.

Content analysis assigns codes to interview excerpts, and a replication study repeats earlier work with a new group. State your study limitations.

Include people who stopped using the tool to reduce self-selection bias. See [Chapter 17](chapters/17-study-methods-retrieval/index.md).

### What can a study of seven Obsidian users actually tell us?

It can show that certain practices exist and suggest why. The study by Ferreira and colleagues, a 2025 preprint, interviewed seven computer-science researchers at one lab and reported four retrieval routes and a link between retrieval plans and note maintenance.

It cannot show how common those practices are, whether they apply to novelists or lawyers, why people abandon the tool or whether linking improves recall. A larger sample reduces chance error but does not remove bias; a replication with a different group would test how far the findings travel. See [Chapter 17](chapters/17-study-methods-retrieval/index.md).

### How do I decide whether a knowledge management program is worth the cost?

Estimate return on investment as annual benefit minus annual cost, divided by cost, and show every assumption. Then test the assumptions in a pilot.

**Example:** for 50 people, saving 30 minutes a week each at 70 per hour over 46 weeks is worth 80,500; against a cost of 60,000 that is about 34 percent. At 20 minutes the return turns negative.

An executive sponsor and someone accountable, sometimes a Chief Knowledge Officer, keep it funded. State the business value in the organization's own terms and agree success metrics early.

Because one assumption can flip the result, judge the program also on measured outcomes such as time to find a fix, onboarding time and risk reduced. See [Chapter 18](chapters/18-km-programs-change/index.md).

### How could these ideas be combined in a meeting-to-graph workflow?

Announce recording, capture a transcript, have a tool draft the summary, decisions, action items and open questions, then have a person verify each against the transcript. File the results as typed notes linked to people, projects and systems, with the source line recorded. Load decisions into a graph and query them.

**Example:** a decision note carries `type: decision`, an owner, a date, `meeting:` and `affects:` links, so a later query finds every accepted decision that touches the Order API.

Action item extraction and summary verification are the two steps where mistakes are most likely to reach other people, so follow-up drafts also need a human reader.

Put the human check before anything is shared. See [Chapter 14](chapters/14-ai-meeting-notetakers/index.md).

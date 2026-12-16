# Glossary of Personal Knowledge Graphs

#### Access Control

The rules and mechanisms that decide who can do what to which data.

#### Action Item Extraction

Identifying the tasks someone agreed to in a meeting, with an owner and due date where these are stated.

**Example:** "Sam will move the report to the replica by Friday."

#### Adoption

People actually taking up something and continuing to use it.

**Example:** Team members still writing decision notes six months after a launch.

Contrast with: [Feature Versus Adoption](#feature-versus-adoption)

#### Adoption Barrier

Anything that stops people from starting or continuing a new practice.

#### Agent Instruction File

A text file, often Markdown, that tells agents how to work in a particular folder or project: its structure, conventions and prohibitions.

**Example:** `AGENTS.md` at the root of a vault saying never to rename files.

Contrast with: [Agent Skill](#agent-skill)

#### Agent Memory

Information an AI system keeps across conversations so that later behavior can draw on it.

**Example:** An assistant recalling that the user prefers metric units.

#### Agent Skill

A packaged, reusable set of instructions, sometimes with scripts, that an agent loads when a task calls for it.

**Example:** A procedure named "file a meeting note".

Contrast with: [Agent Instruction File](#agent-instruction-file)

#### Agent Write Access

Permission for an agent to create, edit, move or delete notes.

**Example:** An agent allowed to file new meeting notes and update links.

Contrast with: [Read-Only Access](#read-only-access)

#### AI Agent

A system that uses a model to pursue a goal over several steps, choosing tools, observing results and deciding what to do next.

A [personal agent](chapters/12-llms-agents-mcp/index.md#personal-agents-and-the-pkg) works on one person’s behalf across tasks and over time.

**Example:** Preparing a weekly meeting brief by following links from attendees to their open tasks.

Contrast with: [AI Assistant](#ai-assistant)

#### AI Assistant

An application that wraps a language model in a conversation, often adding memory, file upload and other features.

**Example:** A chat product that can read an attached meeting transcript.

#### AI Credits

A vendor's unit for metering model use, so that heavier requests consume more.

**Example:** A long transcript summary using more of a monthly allowance than a short rewrite.

#### AI Meeting Notetaker

A tool that records or listens to a meeting, converts the speech to text and uses a language model to produce notes from it.

#### Alias

A secondary label that refers to the same concept as its preferred label.

**Example:** "Mpls" is an alias for the concept "Minneapolis". In SKOS an alias is called an alternate label.

#### Alternate Label

A label for a concept other than its preferred label, such as a synonym, abbreviation or common misspelling.

**Example:** "Notebook computer" is an alternate label for the concept whose preferred label is "Laptop".

#### API

An application programming interface: a defined way for one program to request data or actions from another.

**Example:** A script asking a task service for all open items.

#### Atomic Note

A note that holds exactly one idea, stated so that it can be understood and linked on its own.

**Example:** A note titled "Reporting queries should not lock the orders table."

#### Attachment

A non-text file, such as an image, PDF or recording, stored alongside notes and referred to from them.

**Example:** A whiteboard photograph embedded in a meeting note.

#### Attribute

A named value that describes an entity or a connection between entities.

**Example:** A server's operating system, or the date a person joined a project.

#### Audit Log

A time-stamped record of who accessed or changed what.

**Example:** An entry showing that an agent edited a page at 14:02.

#### Authentication

Establishing who a person or program is, typically by checking a credential.

**Example:** Signing in with a password and a hardware key.

Contrast with: [Authorization](#authorization)

#### Authorization

Deciding what actions an established identity is permitted to perform.

**Example:** Allowing a user to read a note but not to edit it.

Contrast with: [Authentication](#authentication)

#### Autocomplete

A feature of an editor that suggests existing concepts while the user types, and completes the text when the user accepts a suggestion.

**Example:** Typing `[[Lon` in a PKG editor suggests the existing note "London".

#### Automatic Summarization

Producing a shorter version of a text by machine.

#### Backlink

The reverse view of a link, shown on a note as one of the other notes that point to it.

**Example:** Opening the Order API note shows that the incident report refers to it.

See also: [Bidirectional Link](#bidirectional-link)

#### Backup and Restore

The paired safeguard of keeping a separate copy of data and recovering working data from it.

**Example:** Restoring a deleted folder from last week's copy on another disk.

#### Bases

Obsidian's database views, which show Markdown notes as table rows or board cards filtered by their properties while the data stays in the files.

**Example:** A table of every note with `type: decision`, showing owner and status.

See also: [Database View](#database-view)

#### Batch Conversion

Applying the same transformation to many files at once.

**Example:** Rewriting the links in 2,000 notes with one script.

#### Bidirectional Link

A link that a tool makes navigable from both ends, so that writing it once also shows it on the target.

See also: [Backlink](#backlink)

#### Block

A unit of content smaller than a page that a tool treats as an object, such as a paragraph, list item, heading or code sample.

#### Block Reference

A link to one particular block rather than to a whole page.

**Example:** Citing the single bullet in a meeting note where the deadline was agreed.

#### Block-Based Graph

A graph in which blocks, and not only pages, are vertices that can be referenced and queried.

**Example:** Linking to one bullet on a daily page as a target in its own right.

#### Bot-Free Capture

Recording a meeting from a participant's own device, using its audio, so that no extra attendee appears in the call.

#### Bring Your Own Agent

Using an agent of the user's choice with a tool's notes, through MCP, a command line or files, instead of only the built-in assistant.

**Example:** Pointing a coding agent at a Markdown vault folder.

Contrast with: [Bring Your Own AI](#bring-your-own-ai)

#### Bring Your Own AI

Connecting the user's own model account or key to a tool instead of using the vendor's.

#### Broken Link

A link that points to nothing because its target was renamed, deleted or left behind.

**Example:** `[[Vendor B]]` after that note was removed.

#### Business Value

The benefit an initiative brings in terms the organization cares about, such as revenue, cost, risk, quality or speed.

**Example:** New engineers becoming productive sooner.

#### Callout

A highlighted block that sets off a warning, tip or summary from the surrounding text.

**Example:** A warning box above a step that deletes data.

#### Canonical Entity

The single agreed record that stands for a real-world thing, with a stable identifier that other records point to.

**Example:** One entry for a supplier that every personal note links to.

#### Canvas

A two-dimensional surface on which a person places cards, notes and images and draws connections between them.

**Example:** Arranging the notes for a migration from left to right by phase.

Contrast with: [Graph View](#graph-view)

#### Capstone Project

The concluding substantial piece of course work, drawing together at least three strands and producing something others can inspect.

**Example:** A decision history for a real team with a tested prediction.

#### Capture

The moment of getting something worth keeping into a note system before it is lost.

#### Case Study

A detailed examination of one or a few instances in their real setting.

**Example:** Observing how one research group uses a shared vault.

#### Change Management

The planned effort to help people move to new ways of working through explanation, involvement, training, support, listening and adjustment.

**Example:** Co-designing the decision template with the team that will use it.

#### Changelog

The cumulative, dated list of a product's release notes.

#### Chief Knowledge Officer

A senior person accountable for an organization's program to improve how knowledge is created, shared and retained.

#### Class

The term used in object-oriented programming and ontology languages for a category of things, often arranged so that one category sits under another.

**Example:** A class Service placed under a broader class System.

See also: [Entity Type](#entity-type)

#### Cloud Storage

An arrangement in which the authoritative copy of data is on a provider's servers and reached over a network.

#### Column-Level Permission

A restriction on particular properties of records that a person may otherwise see.

**Example:** A team member sees project rows but not the salary column.

#### Command-Line Interface

A program operated by typed commands, which an agent with shell access can also run.

**Example:** A command that appends a line to today's daily note.

#### Conflict Resolution

Deciding what a shared graph states when sources disagree.

**Example:** Choosing between two recorded owners of one system.

#### Connected Component

A group of vertices in which each can reach every other by some path, ignoring direction, and none links outside the group.

**Example:** A cluster of recipe notes with no links to any work note.

#### Consent

A person's informed agreement to a particular collection or use of information about them.

**Example:** Agreeing that an interview may be quoted anonymously.

See also: [Recording Consent](#recording-consent)

#### Content Analysis

A systematic method that divides material into pieces, assigns each a code from a set of categories and examines what the codes show.

**Example:** Coding forum posts as capture, organizing or retrieval problems.

#### Context Window

The maximum amount of text, measured in tokens, that a model can consider at once, including instructions, material, conversation and reply.

**Example:** A large vault does not fit, so only selected notes are supplied.

#### Controlled Study

A study that compares conditions while holding other things as equal as possible, usually by assigning participants at random.

**Example:** Comparing recall between randomly assigned linking and non-linking groups.

#### Controlled Vocabulary

An agreed list of terms to be used for some purpose in place of whatever word comes to mind.

**Example:** Status may only be proposed, accepted or superseded.

#### Cost per Request

What each call to a service consumes, whether money, service credits or battery.

#### CSV

Comma-separated values, the most common format for rows and columns of text, with commas dividing the fields.

**Example:** `title,owner,status`

#### Cypher

A graph query language that began with the Neo4j database and is supported by several other products.

**Example:** `MATCH (d:Decision)-[:SUPERSEDES]->(old) RETURN d, old`

Contrast with: [GQL](#gql)

#### Daily Note

A note named for a date and used as that day's scratch space.

**Example:** A note titled "2026-12-08" holding meeting jottings and tasks.

#### Data

Recorded symbols, such as numbers, characters, timestamps or audio samples, that have not yet been given a meaning.

**Example:** The string "2026-12-08" on its own is data until something says what the date refers to.

#### Data Export

Producing a copy of data in a form that can leave the system.

#### Data Import

Reading a copy of data produced elsewhere into a system.

#### Data Leakage

Data reaching someone who should not have it, whether by attack or by accident.

**Example:** A public share link left on a page of customer details.

#### Data Mapping

A field-by-field statement of where each piece of source data goes in a target and how it changes on the way.

**Example:** Source column "Due" becomes property `due_date` in ISO date form.

See also: [Schema Mapping](#schema-mapping)

#### Data Model

A description of what kinds of things are stored and how they may be connected.

#### Data Ownership

The right to decide about data: to use, share, move and delete it.

**Example:** Settling whether notes written on a work laptop leave with the employee.

#### Data Pipeline

A sequence of processing steps, each feeding the next, run repeatedly and automatically.

**Example:** Nightly export, conversion and loading of notes into a graph database.

#### Data Privacy

The right and practice of controlling how information about people is collected, used, shared and kept.

**Example:** Removing colleagues' health details before sending notes to an AI service.

#### Data Residency

The physical or legal location where data is stored and processed, which some laws and contracts restrict.

**Example:** A contract requiring customer records to stay in the European Union.

#### Data Stewardship

The day-to-day work of looking after a set of data: keeping definitions accurate, merging duplicates and answering questions.

#### Database View

A presentation of many notes as records, such as a table, list, calendar or board, filtered and sorted by their field values.

**Example:** A table of all decision notes sorted by date.

#### Decision Context

The facts, constraints and pressures that existed when a choice was made.

**Example:** The report was locking the orders table and no budget existed for new hardware.

#### Decision History

The linked set of decision records over time, with relationships among them and to the people, projects and notes they relied on.

See also: [Decision Record](#decision-record), [Superseding Link](#superseding-link)

#### Decision Log

A simple chronological list of decisions, often one line each.

#### Decision Outcome

What actually happened after a choice was carried out, added to its record later.

**Example:** "Lock incidents stopped; reports lag by five minutes."

#### Decision Owner

The one named person accountable for a choice.

**Example:** `owner: "[[Sam Rivera]]"`

#### Decision Prediction

Using past linked decisions to estimate what a new decision, or its outcome, is likely to be.

**Example:** Estimating from similar vendor choices whether a new proposal will be accepted.

#### Decision Query

A graph query run over linked decision records to answer a question about past choices.

**Example:** Which accepted decisions depend on one that has since been superseded?

#### Decision Rationale

The stated reasons for a choice, including what was traded away.

**Example:** Accepting slightly stale figures to stop blocking customer orders.

#### Decision Record

A note about one decision, holding its context, options considered, choice, rationale, owner, date, status and later outcome.

**Example:** A note recording that the nightly report will run on a read replica, and why.

See also: [Decision History](#decision-history)

#### Decision Status

A value from a short fixed list saying where a decision currently stands.

**Example:** `proposed`, `accepted` or `superseded`.

#### Decision Template

The reusable skeleton that keeps decision records consistent.

**Example:** Fixed fields for context, options, rationale, owner, date and status.

#### Decision Timeline

A display of decision records in date order, so that the sequence of changes can be seen.

#### Default Note Template

A template applied automatically to every new note, so that consistency does not depend on remembering to insert one.

**Example:** Every new note starts with `type` and `created` fields.

#### Definition

A statement that describes a concept and distinguishes it from all other concepts.

#### Degree

The number of edges that touch a vertex.

**Example:** A note with two outgoing links and one incoming link has a count of 3.

#### Directed Acyclic Graph

A graph with directed edges and no path that leads from a vertex back to itself.

**Example:** Task dependencies in which no task can depend, even indirectly, on itself.

Contrast with: [Hierarchy](#hierarchy)

#### Directed Edge

An edge that points from one vertex to another, so that it has a start and an end.

**Example:** Sam to Order API, read as "Sam owns Order API".

Contrast with: [Undirected Edge](#undirected-edge)

#### Duplicate Detection

Finding records that describe the same thing and should be merged.

**Example:** Spotting notes titled "Order API" and "Orders API".

#### Early Access Release

A software version offered to some users, often paying supporters or volunteers, before general availability; its features may still change or be withdrawn.

**Example:** A build marked "early access" in Obsidian's changelog.

#### Edge

A connection between two vertices in a graph. An edge can be untyped or have a type, and in a labeled property graph it can also have properties.

#### Edge Label

A name attached to an edge that says what kind of connection it is.

**Example:** `owns`, `reads` or `copies`.

#### Edit Corruption

Damage to notes caused by a faulty change, such as truncated text, unparseable frontmatter, lost block identifiers or subtly altered meaning.

**Example:** A rewrite that turns "may migrate" into "will migrate".

#### Embedding

A list of numbers representing a piece of text, produced by a model so that texts with similar meaning get nearby numbers.

#### Employee Turnover

The movement of people out of and into an organization over time.

#### Employer Policy

An organization's stated rules on tools, data handling, storage, AI services and what happens when someone leaves.

**Example:** A rule that meeting audio may not be sent to unapproved services.

#### Encryption

Scrambling data so that only a holder of the key can read it.

**Example:** End-to-end sync in which the provider cannot read note content.

#### Enterprise Integration

Connecting an organization's systems so that information can flow and be used across them.

**Example:** Linking the staff directory, ticket system and document store.

#### Enterprise Knowledge Graph (EKG)

A knowledge graph that stores the shared, curated knowledge of an entire organization, and is usually governed by a central team.

#### Enterprise Search

Finding information across an organization's many sources from one place, while respecting each user's permissions.

**Example:** One query returning tickets, documents and published notes the searcher may see.

#### Entity

A distinct thing about which information is recorded, one that can be told apart from other things.

#### Entity Linking

Deciding which specific thing a text mention refers to, by matching it to a note or registry entry.

**Example:** Connecting "the order service" to the Order API note.

Contrast with: [Named Entity Recognition](#named-entity-recognition)

#### Entity Resolution

Deciding which records or mentions refer to the same real-world thing.

**Example:** Recognizing that "S. Rivera" and "Sam Rivera" are one person.

See also: [Canonical Entity](#canonical-entity)

#### Entity Type

The category that a set of entities shares.

**Example:** Person, System, Decision or Meeting.

Contrast with: [Instance](#instance)

#### ETL

Extract, transform and load: the three stages of moving data from a source, reshaping it and writing it into a target.

**Example:** Reading notes, converting their frontmatter and creating graph vertices.

#### Evergreen Note

A note written to be revised and improved over a long time rather than filed and forgotten; a term associated with Andy Matuschak.

**Example:** A claim-titled note that gains a new counterexample each time one is found.

#### Evidence

Information that bears on whether a claim is true.

#### Evidence Checklist

A set of questions to ask of any claim about how people use a tool.

**Example:** Who was studied, how many, how were they chosen and who reported it?

#### Evidence Gap

A question that matters and has no adequate study.

**Example:** Whether linking notes improves later decisions at work.

#### Evidence Table

A list of claims with their sources, grades and limits, so that a conclusion can be inspected.

**Example:** One row per claim, with a column saying why it might be wrong.

See also: [Source-Graded Evidence Table](#source-graded-evidence-table)

#### Executive Sponsor

A senior leader who backs a specific initiative, secures money and staff and removes obstacles.

#### Explicit Knowledge

Understanding that has been expressed in words, numbers, diagrams or code, so that another person can read it without its author present.

**Example:** A runbook, a proof or a note titled "Why we export before renaming folders."

#### Export Right

A person's ability, granted by contract or law, to obtain a copy of their data in a usable form.

**Example:** A service clause promising download of all pages before closure.

#### Extended Mind

The thesis, proposed by Andy Clark and David Chalmers in 1998, that an external object relied on reliably and directly can count as part of a person's thinking.

**Example:** A notebook that someone consults as readily as their own memory.

#### Feature Versus Adoption

The distinction between a capability existing and anyone using it.

**Example:** A release note shows that sharing was shipped, not that teams share notes.

#### Flat File

A file that holds records with no internal links or nesting, typically one record per line.

#### Fleeting Note

A quick, rough reminder written so that a thought is not lost, meant to be processed or discarded soon.

**Example:** "Check whether backlinks survive export."

Contrast with: [Permanent Note](#permanent-note)

#### Folder

A named container that holds notes and other containers, giving each item one location.

Contrast with: [Tag](#tag)

#### Folder Versus Tag Versus Link

The comparison of three ways to find a note again: by its single location, by a shared keyword or by a reference from a related note.

**Example:** A vendor note can sit in `Procurement/`, carry `#decision` and be referenced from the data residency note.

#### Follow-Up Draft

A message to attendees prepared from a meeting's content, for a person to review and send.

**Example:** An email listing the agreed tasks and open questions.

#### Freemium

A license model in which a basic tier costs nothing and further features or capacity are paid.

**Example:** A free personal plan with paid team features.

#### Frontmatter

A block of metadata at the very top of a text file, separated from the body by a line of three hyphens before and after.

**Example:** A note that begins with `type: decision` and `status: accepted` between the hyphen lines.

#### Generalizability

The extent to which a finding applies beyond the people and setting studied.

**Example:** Results from a few researchers may not hold for sales staff.

#### Governance

The system of decision rights and rules for shared data and knowledge: who defines terms, who approves changes and how disputes are settled.

#### GQL

The Graph Query Language, an international standard (ISO/IEC 39075, published 2024) for querying property graphs, following the pattern-matching style of Cypher.

See also: [Cypher](#cypher)

#### Graph

A structure consisting of a set of items together with a set of connections, each joining a pair of those items.

See also: [Vertex](#vertex), [Edge](#edge)

#### Graph Database

A database that stores data as vertices and edges and is designed to query the relationships between them directly.

#### Graph Pattern Matching

Describing a small shape and asking a database for every place in the graph where that shape occurs.

**Example:** Find every Person who owns a System that had an Incident.

#### Graph Query

A request, written in a query language, that describes what is wanted from a graph and lets the software find it.

**Example:** `MATCH (n:Note)-[:LINKS_TO]->(:Note {title: 'Order API'}) RETURN n.title`

See also: [Cypher](#cypher), [GQL](#gql)

#### Graph Traversal

The act of moving through a graph from vertex to vertex along edges.

**Example:** Going from a decision to its meeting and then to the people who attended.

#### Graph View

A picture that a note tool draws from links, showing notes as dots and links as lines.

**Example:** Zooming out to spot a cluster of notes about one vendor.

#### Grounding

Tying an answer to specific sources, so that each statement can be checked against something.

**Example:** Each sentence of a reply cites the note it came from.

#### Hallucination

Model output that is fluent and confident but false or unsupported.

**Example:** A cited meeting that never took place.

Contrast with: [Grounding](#grounding)

#### Heading

A line marked with one or more `#` characters to title a section, where the number of marks gives its level.

#### Hierarchy

An arrangement in which each item except the top one sits under exactly one parent.

#### Hub Note

A note that has unusually many links compared with other notes.

**Example:** A project note referred to by every meeting, task and decision for that project.

#### Human in the Loop

An arrangement in which a person reviews or approves an automated step before it takes effect.

**Example:** Approving each proposed change to a note after seeing the difference.

#### Identifier

A value that picks out exactly one item and keeps doing so over time.

**Example:** A URI, or a fixed ID that survives renaming the note.

#### In-Note Link

A link in the body of the current note, followed as a way to reach another note.

**Example:** Jumping from a project page to the meeting it mentions.

#### Inbox

The single holding place where new, unprocessed material lands.

**Example:** A folder that receives every clipped page and quick jotting until it is sorted.

#### Inbox Processing

The routine of emptying the holding place for new material by deciding what to delete, file, rewrite or link.

**Example:** Turning a jotted reminder into a linked note and discarding two stale clippings.

#### Incentive

A reason that makes a person more likely to do something.

#### Index File

A file listing the pages of a wiki with a line about each, so that an agent can locate relevant ones without reading everything.

#### Index Note

A note whose main job is to list entry points into other notes.

**Example:** A page with one link for each active project.

#### Information

Data placed in a context that gives it meaning, so that a reader can tell what is being stated about what.

**Example:** "The incident follow-up meeting was held on 2026-12-08."

#### Information Overload

The state in which more relevant-looking material arrives than a person can evaluate and use, so that decisions become slower or worse.

**Example:** Forty unread articles that all seem important, none of which gets applied.

#### Ingest Operation

The step in a model-maintained wiki that takes a new source, writes a summary page and updates the pages it affects.

**Example:** Adding a paper and revising three concept pages that it bears on.

#### Instance

A particular entity that belongs to a category.

#### Integrated Personal Knowledge Graph (IPKG)

A personal knowledge graph that is connected to the knowledge graph of an organization.

#### Integration

Making separate systems work together so that knowledge in one can be used in another.

**Example:** Showing calendar events inside a daily note.

#### Integration Plan

A description of how a group's personal graphs will connect to a shared one.

**Example:** Roles, permissions, what gets published, who reviews it and how success is measured.

#### Intellectual Property

Legally protected creations of the mind, such as inventions, software, writing and trade secrets.

**Example:** An unreleased algorithm described in an engineer's work notes.

#### Interview Protocol

The script for a research interview: opening, consent wording, main questions, follow-up probes and tasks.

**Example:** "Show me the last old note you needed and how you found it."

#### Interview Study

Research that collects data by asking people open questions and following up.

#### ISO Definition

A definition written to the rules of ISO/IEC 11179: a precise, concise statement of what the concept is, that is not circular, and that does not rely on an unstated example or context.

#### ISO Metadata Registry

A metadata registry whose entries and definitions follow the ISO/IEC 11179 standard.

#### JSON

A data format that uses braces, brackets and quoted keys, widely used to exchange data between programs.

**Example:** `{"status": "accepted", "date": "2026-12-08"}`

#### JSON Canvas

An open file format for canvases, published by the Obsidian team, that stores cards and the connections between them as JSON.

#### Kanban View

A display of records as cards in columns, one column per value of a property, where moving a card changes the value.

**Example:** Dragging a decision card from "proposed" to "accepted".

#### Knowledge

Information that a person can use to explain, decide or act, because it is connected to other things that person already understands.

**Example:** Knowing that the nightly report should read from a replica because it once locked the orders table.

Contrast with: [Data](#data), [Information](#information)

#### Knowledge Base

An organized collection of knowledge that is meant to be queried.

#### Knowledge Graph

A data structure that stores concepts as vertices and the relationships between them as edges.

#### Knowledge Management Program

A funded, ongoing organizational effort to improve how knowledge is created, found, shared and retained.

**Example:** A two-year initiative with a sponsor, staff and agreed measures.

#### Knowledge Registry

A store of descriptions about knowledge items, such as their names, definitions, types, owners and locations, rather than the items themselves.

**Example:** A catalog entry saying who owns a report and where it is kept.

Contrast with: [Knowledge Repository](#knowledge-repository)

#### Knowledge Repository

The storage side of a knowledge system, where the items themselves are kept.

**Example:** A document store holding the reports and meeting records.

Contrast with: [Knowledge Registry](#knowledge-registry), [Registry vs. Repository](#registry-vs-repository)

#### Knowledge Sharing

The movement of knowledge from someone who has it to someone who needs it, so that it can be used.

**Example:** A colleague reading another's incident note before touching the same system.

#### Knowledge Silo

A body of knowledge held by one group or person that others cannot easily reach, often without knowing it exists.

**Example:** Support staff knowing of a recurring fault that developers never hear about.

#### Knowledge Worker

A person whose main output depends on finding, interpreting, combining and creating knowledge.

#### Labeled Property Graph (LPG)

A graph in which every vertex and every edge has a label, and either can have any number of key-value properties.

#### Large Language Model

A program that has learned statistical patterns from a very large body of text and uses them to continue a piece of text.

#### Least Privilege

The principle of giving each person or program only the access its task requires, for only as long as needed.

**Example:** An agent that can read one project folder rather than the whole vault.

#### Legacy Semantic Web Stack

This book's name for the standards built to carry out the machine-readable web vision, including RDF, RDF Schema, OWL and SPARQL.

#### Link

A reference written in one note that points to another.

**Example:** The text `[[Order API]]` inside an incident note.

See also: [Wiki Link](#wiki-link)

#### Link Integrity

The condition in which every link points to something that exists and is what the author meant.

#### Link Suggestion

A tool's proposal of a connection between notes, based for instance on a mentioned title or alias, or on similar meaning.

**Example:** Offering to link the words "Order API" to the note of that name.

#### Linked Data

The practice of publishing data with identifiers that can be looked up on the web and that link to other people's data.

**Example:** A record about a city that points to another publisher's record for the same city.

#### Lint Operation

A health check of a model-maintained wiki that looks for contradictions, stale claims, orphan pages and missing links.

**Example:** Finding two pages that give different release dates.

#### Literature Note

A record, in the reader's own words, of what a particular source says, with enough citation to find the passage again.

**Example:** A summary of an interview study's finding with the authors, year and page.

#### LLM Wiki

A pattern, described by Andrej Karpathy in April 2026, in which a language model writes and cross-links a Markdown knowledge base from source documents.

See also: [Raw Source](#raw-source), [Wiki Schema](#wiki-schema)

#### Local API

A programming interface served by an application on the user's own computer and reachable only from it.

**Example:** A plugin that lets a script create notes while the note application is running.

#### Local Storage

An arrangement in which the authoritative copy of files is on a device the user controls.

#### Local-First Software

Software designed so that the primary copy of data lives on the user's devices and works fully offline, with syncing and collaboration added on top.

Contrast with: [Cloud Storage](#cloud-storage)

#### Log File

A date-ordered record of what was added to a collection and what was changed.

**Example:** An entry saying that a transcript was processed and five pages updated.

#### Map of Content

An index note with commentary that groups links on one topic and says how they relate; a term popularized by Nick Milo.

**Example:** "Start with these two definitions; the incident notes show the problem; the proposal addresses it."

#### Markdown

A lightweight text format in which plain-text marks, such as `#` for a header, describe the structure of a document. Created in 2004, it is the native format of most PKG tools.

#### Markdown to LPG

Conversion of notes into a labeled property graph, with notes becoming vertices, links becoming edges and frontmatter becoming properties.

Contrast with: [Markdown to RDF](#markdown-to-rdf)

#### Markdown to RDF

Conversion in which each note becomes a resource with a URI, its title and aliases become labels and its links become triples.

Contrast with: [Markdown to LPG](#markdown-to-lpg)

#### Master Data

The core, shared, relatively stable data about the things an organization runs on.

**Example:** The official lists of people, products, customers, systems and locations.

#### MCP Client

The part of an AI application that connects to protocol servers and passes their tools to the model.

**Example:** The component in a chat application that lists a note server's search tool.

Contrast with: [MCP Server](#mcp-server)

#### MCP Server

A program that exposes callable tools, readable data and prompt templates to AI applications over the Model Context Protocol.

**Example:** A program offering `search_notes` and `read_note` for a vault.

Contrast with: [MCP Client](#mcp-client)

#### Meeting Brief

A document prepared before the next meeting that gathers earlier notes, open actions and context on attendees and topics.

**Example:** A page showing last month's unfinished tasks for the same group.

#### Meeting Summary

A shorter account of what was discussed in a meeting.

**Example:** A paragraph on the incident, the options raised and the direction chosen.

Contrast with: [Meeting Transcript](#meeting-transcript)

#### Meeting Transcript

The written text of what was said in a meeting, the record from which other meeting outputs are made.

**Example:** Timestamped lines, each with a speaker's name.

Contrast with: [Meeting Summary](#meeting-summary)

#### Meeting Transcription

The process of turning a meeting's speech into written text, usually with a label for each speaker.

#### Memex

A hypothetical desk, imagined by Vannevar Bush in 1945, that would store a person's books, records and letters and link them by trails of association.

#### Mental Model

A simplified internal picture of how something works, used to predict what will happen.

**Example:** "A thermostat switches heating on below a set temperature."

#### Merge Problem

The difficulties that arise when knowledge built separately is combined, such as duplicates, conflicting statements and inconsistent terms.

**Example:** Two vaults naming one system differently and listing different owners.

#### Metadata

Data that describes other data, letting software filter and sort items without understanding their prose.

#### Metadata Registry

A system that stores metadata, meaning the names, definitions and other descriptions of data elements, without necessarily storing the data elements themselves.

#### Model Context Protocol

An open standard (MCP), introduced by Anthropic in November 2024, for connecting AI applications to data sources and tools.

See also: [MCP Server](#mcp-server), [MCP Client](#mcp-client)

#### Model Router

A component that picks a model for each request based on the task, trading quality against cost and speed.

**Example:** Sending a simple rewrite to a small model and a long analysis to a larger one.

#### Named Entity Recognition

Finding spans of text that name things and assigning each a category.

**Example:** Marking "Ana" as a person and "Project Atlas" as a project.

Contrast with: [Entity Linking](#entity-linking)

#### Namespace

A shared prefix that keeps identifiers from colliding and shortens them.

**Example:** `ex:OrderAPI` standing for a long web address.

#### Naming Convention

An agreed rule for how note titles are written, so that they can be predicted and searched.

**Example:** Every incident note begins with "Incident" followed by the date.

#### Neighbor

A vertex joined to a given vertex by a single edge.

**Example:** Every note that links to, or is linked from, the Order API note.

#### Network

A connected structure in which any item may link to any other, with no root and no single parent.

**Example:** A note linked from a project, a person and a topic at once.

#### NLP Service

A natural language processing service that analyzes text and returns structure, such as language, topics, key phrases, mentioned entities or a summary.

**Example:** Sending a paragraph and getting back the people and places it names.

#### Node Label

A name on a vertex in a property graph that states what kind of thing it is, written by convention in capitalized words.

**Example:** `Note`, `Person` or `Decision`.

Contrast with: [Relationship Type](#relationship-type)

#### Note

A small, self-contained record that a person writes or saves in order to use it again.

#### Note Granularity

The amount of content placed in one note, ranging from a single claim to a long document.

**Example:** Splitting a two-page meeting write-up into one note per decision.

See also: [Atomic Note](#atomic-note)

#### Note Quality Review

A systematic check of a sample of notes against stated criteria.

**Example:** Checking twenty notes for a clear title, one idea and at least one link.

#### Note-Taking

The activity of writing or saving records for later use.

#### Notion

A hosted workspace product that combines documents and databases.

#### Notion Database

In Notion, a collection of pages that share a set of typed properties and are shown through views, where each row is itself a page.

**Example:** A Task collection with status, owner and due date columns.

#### Notion Relation

A Notion property type that links rows in one database to rows in another.

**Example:** A *Project* column on a Task table connecting each task to its project.

#### Object-Based Notes

A design in which every item is an object of a declared category, such as Person, Book, Meeting or Decision.

**Example:** Creating a meeting produces a record with attendee and date fields rather than a blank page.

#### Obsidian

A proprietary note tool that stores each note as a Markdown file in a local vault, with wiki links, computed backlinks, a graph view and frontmatter properties.

#### Onboarding

Bringing a new person to the point of working effectively.

**Example:** Giving a new hire a map of key decisions and system owners.

#### Ontology

A formal description of the kinds of things in a domain, the connections allowed among them and rules from which further facts can be inferred.

**Example:** A rule that anything owned by a team member is the team's responsibility.

Contrast with: [Taxonomy](#taxonomy)

#### Open Format

A file format whose specification is published and which anyone may implement without permission or fee.

#### Options Considered

The real alternatives weighed for a choice, each with a line on why it was or was not taken.

**Example:** Run on a replica; reschedule the job; buy a reporting service.

#### Orphan Note

A note with no links in or out.

**Example:** A clipped article that was saved and never connected to anything.

Contrast with: [Hub Note](#hub-note)

#### Outline

A page structured as a tree of indented, bulleted items that can be folded, moved and addressed individually.

**Example:** A bullet nested under "Risks" is understood to be a risk.

#### PARA Method

Tiago Forte's scheme that sorts material by how actionable it is into Projects, Areas, Resources and Archives.

**Example:** A product launch goes under Projects and team budgeting under Areas.

#### Path

A sequence of vertices in which each consecutive pair is joined by an edge.

#### Peer Review

Evaluation of research by other researchers before publication.

#### Permanent Note

A statement of one idea of the author's own, written to make sense without the source or the moment that prompted it.

**Example:** "Links with a stated reason are easier to reuse than bare links."

#### Personal Information Management

The handling of the information items a person keeps, such as email, files, calendar entries, contacts and bookmarks.

#### Personal Knowledge Base

The organized collection of notes and references that one person builds and maintains for their own use.

**Example:** A researcher's folder of Markdown pages on papers read, ideas and open questions.

#### Personal Knowledge Graph (PKG)

A knowledge graph, usually built from linked Markdown notes, in which an individual captures their own concepts and the connections between them.

#### Personal Knowledge Graph API

A programming interface designed around the operations a PKG needs, such as adding a statement, finding an entity, listing its relationships and controlling access.

#### Personal Knowledge Management

The habits and tools an individual uses to collect, organize, connect and reuse what they learn.

Contrast with: [Personal Information Management](#personal-information-management)

#### Personally Identifiable Info

Information that identifies a person, directly or in combination.

**Example:** A name, an address, or a job title combined with a small team.

#### Pilot Project

A small, time-limited trial that tests whether an idea works before wider rollout.

**Example:** Eight volunteers trying shared decision notes for three months.

#### PKG to EKG Integration

Letting knowledge from personal graphs contribute to the organization's shared graph, and letting the shared graph help people as they write.

**Example:** Publishing a reviewed incident note while autocomplete offers official system names.

See also: [Integrated Personal Knowledge Graph (IPKG)](#integrated-personal-knowledge-graph-ipkg)

#### Plain Text

A file that contains only characters, with no hidden formatting or application-specific structure.

#### Plugin

An add-on that runs inside an application to extend what it can do.

#### Plugin Integration

Using an add-on as the bridge between a note tool and another system.

**Example:** Pulling calendar events into daily notes.

#### Portable Skill

A skill written so that more than one agent or product can use it, typically plain Markdown instructions that depend on open formats.

#### Position Paper

A publication that states and defends a view rather than reporting measurements.

#### Prediction Baseline

The result of the simplest possible prediction method, against which any other method is judged.

**Example:** Always guessing the most common past choice.

#### Prediction Evaluation

Testing predictions on decisions not used to build the method, ideally ones made later than those it learned from.

**Example:** Building from 2025 records and testing on 2026 records.

#### Prediction Explanation

A statement of why a prediction was made.

**Example:** Listing the three most similar past decisions with their rationales.

#### Preferred Label

The single label chosen as the standard name of a concept.

**Example:** "Laptop" is the preferred label for the concept that also has the alternate label "Notebook computer".

#### Preprint

A research paper made public before formal review.

**Example:** A manuscript posted on arXiv.

Contrast with: [Peer Review](#peer-review)

#### Primary Source

A source from the party making the claim, read directly.

**Example:** A vendor's release notes for what it shipped, or a paper's own findings.

Contrast with: [Secondary Source](#secondary-source)

#### Progressive Summarization

Tiago Forte's method of adding layers of emphasis to a note on successive visits: highlights, then key phrases, then a short summary at the top.

**Example:** On the second reading, bolding two sentences inside an earlier highlighted passage.

#### Prompt

The input given to a model: a question or instruction, together with any material and standing directions.

#### Property

A named value attached to a vertex or an edge in a graph.

**Example:** `status: proposed` on a decision, or `since: 2025-03-01` on an ownership edge.

#### Property Field

A named, typed slot for a value on a note, shown by a tool as a form field and stored as metadata.

**Example:** A *due date* slot that accepts only dates.

#### Property Mapping

Matching property names and values between a source and a target.

**Example:** `due` to `due_date`, or `done: yes` to `status: completed`.

#### Proprietary Software

Software whose source code and reuse rights are held by its owner, who sets the terms of use.

**Example:** A note application that is free to use but whose code is not published.

Contrast with: [Source-Available License](#source-available-license)

#### Prototype

A small working version built to learn something.

**Example:** A script that answers questions from twenty notes and lists which notes it used.

#### Provenance

The record of where a piece of knowledge came from: who asserted it, when, from which source and by what process.

**Example:** A claim marked as taken from the 8 December transcript and extracted by an agent.

#### Qualitative Analysis

Making sense of non-numeric data, such as transcripts and observations, by identifying patterns and meanings.

**Example:** Grouping interview remarks into recurring retrieval habits.

#### Query Block

A query written inside a note whose results are displayed in place.

**Example:** A project page that always lists its open tasks.

#### Query Library

A saved, named and commented collection of queries kept for reuse.

**Example:** Queries called "orphan notes" and "decisions affected by a reversal".

#### Query Operation

The step in a model-maintained wiki that answers a question from its pages, optionally saving a valuable answer as a new page.

**Example:** "How do these two methods differ?" answered and then filed as a comparison page.

#### Raw Source

An original document that an agent maintaining a wiki may read and never changes.

**Example:** An article, paper or meeting transcript.

#### RDF

The Resource Description Framework, a W3C standard for representing knowledge as subject-predicate-object statements, called triples, in which each resource is identified by a URI.

#### RDF Graph

The graph formed by a set of triples, with subjects and objects as vertices and predicates naming the edges.

Contrast with: [Labeled Property Graph (LPG)](#labeled-property-graph-lpg)

#### RDF Versus Property Graph

The comparison of two graph models: bare subject-predicate-object statements, and vertices and edges that can each carry key-value properties.

**Example:** Adding a date to an ownership fact takes extra statements in one and a single edge property in the other.

See also: [Reification Problems](#reification-problems)

#### Read-Only Access

Permission to search and read content while changing nothing.

**Example:** An agent that answers questions from a vault but cannot edit any file.

Contrast with: [Agent Write Access](#agent-write-access)

#### Recording Consent

Participants' agreement to being recorded and, ideally, to what happens to the recording and notes afterward.

**Example:** Asking before starting and stating who will receive the summary.

See also: [Consent](#consent)

#### Registry vs. Repository

A distinction between a registry, which stores metadata about items, and a repository, which stores the items themselves. See [Registry vs. Repository](concepts/registry-vs-repository.md).

#### Reification

Treating a statement as a thing, so that something further can be said about it.

**Example:** Creating a stand-in resource for "Sam owns Order API" in order to record the start date.

#### Reification Problems

The practical costs of that workaround in RDF: more data for each fact, harder queries and data that is harder to read.

See also: [Reification](#reification)

#### Relationship

A meaningful connection between two or more entities.

#### Relationship Type

A name on an edge in a property graph that states what kind of connection it is, written by convention in capitals with underscores.

**Example:** `LINKS_TO`, `OWNS` or `SUPERSEDES`.

#### Release Note

A vendor's description of what changed in one version or on one date.

#### Replication

Repeating a study, ideally with a different group, to see whether the findings hold.

#### Replication Study

A study that repeats an earlier one to test its findings.

**Example:** Running the Obsidian retrieval case study again with a different group of users.

#### Research Agenda

A statement of open questions with proposals for what should be studied.

#### Response Time

How long a suggestion takes to appear after the keystroke that prompted it.

#### REST API

A common style of web interface in which each thing has its own URL and standard methods such as GET, POST and DELETE act on it.

**Example:** `GET /notes/42` returning one note.

#### Retrieval

Getting stored material back when it is needed.

#### Retrieval Route

A particular way of getting from a need to a note.

**Example:** Typing in a search box, or following a link from the current page.

#### Retrieval Strategy

A person's plan for how they will find things, which guides how they write and organize.

**Example:** Titling every note as a claim so that search results read clearly.

#### Retrieval-Augmented Generation

The pattern of first fetching relevant material and then asking a model to compose an answer from it.

**Example:** Fetching three matching notes and passing them to the model with the question.

#### Return on Investment

A comparison of net benefit with cost, computed as benefit minus cost, divided by cost.

**Example:** A benefit of 150 for a cost of 100 gives 50 percent.

#### Revocation

Withdrawing access or permission that was previously granted.

**Example:** Removing a departed contractor's rights and disabling an agent's key.

#### Roam Research

A hosted note tool built on a graph of blocks, which popularized two-way linking and block references and offers attributes and queries.

#### Role-Based Access Control

A scheme (RBAC) that grants permissions to roles and assigns people to those roles.

**Example:** Everyone with the role "editor" may change shared glossary entries.

#### Round Trip

Exporting from one system, importing into another, exporting back and comparing the result with the original.

**Example:** Discovering that aliases vanished on the way through.

#### Sample Size

The number of people or items that a study observes or measures.

#### Schema

A stated set of rules about which types exist in a particular data model, their properties, allowed values and permitted connections.

**Example:** Every Decision must have an owner, and status must be one of three values.

#### Schema Mapping

A statement of which types and connections in a source correspond to which in a target.

**Example:** Source type *Vendor* becomes target type *Supplier*.

See also: [Data Mapping](#data-mapping)

#### Schema.org

A widely used shared vocabulary, launched in 2011 by major search engine companies, for describing things such as people, organizations, events and creative works.

#### Search Field

The retrieval route in which a person types words and picks from the results.

**Example:** Entering "replica" and opening the second match.

#### Second Brain

A popular name, spread largely by Tiago Forte, for a personal collection of notes trusted to remember things for its owner.

See also: [Personal Knowledge Base](#personal-knowledge-base)

#### Secondary Source

A third party's report of a claim that names where it came from, or a case where the original was not read.

**Example:** A newsletter that cites a company's post.

Contrast with: [Primary Source](#primary-source)

#### Self-Reported Data

Information about behavior or opinions that comes from what people say about themselves.

**Example:** A respondent stating that they review notes weekly.

Contrast with: [Telemetry](#telemetry)

#### Self-Selection Bias

Distortion that arises when participants chose to take part and that choice is related to what is being measured.

**Example:** A forum survey on note linking answered mostly by enthusiasts.

#### Semantic Search

Search that compares the numeric representation of a query's meaning with those of stored text and returns the closest matches.

**Example:** A query for "staff leaving" finding a note about employee turnover.

#### Semantic Web

The vision, set out by Tim Berners-Lee and colleagues in 2001, of a web whose links carry machine-readable meaning so software can combine facts from many sites.

#### Service Shutdown Risk

The chance that a tool a person depends on stops being available, or changes so that it can no longer be used.

**Example:** An AI note app announcing that it will close in two months.

See also: [Tool Continuity Plan](#tool-continuity-plan)

#### Sharing Permission

The grant that lets a particular role or person see or change a particular item.

#### Shortest Path

A path between two vertices that uses the fewest edges.

**Example:** Two edges from Sam to the orders table by way of Order API.

#### SKOS

The Simple Knowledge Organization System, a W3C standard built on RDF for representing glossaries, business vocabularies, thesauri and taxonomies.

#### Source Grading

Assigning each claim relied upon one of the grades primary, secondary or unverified.

**Example:** Marking a feature read in an official changelog as primary.

#### Source-Available License

A license that lets people read the source code but restricts what they may do with it.

**Example:** Terms that forbid commercial use or offering the program as a service.

Contrast with: [Proprietary Software](#proprietary-software)

#### Source-Graded Evidence Table

A list of claims about one question in which every source carries a grade of primary, secondary or unverified.

**Example:** At least eight sources on whether agents answer vault questions reliably.

See also: [Evidence Table](#evidence-table)

#### Source-Grounded Chat

An assistant that answers from a set of sources the user chose and attributes its statements to them.

**Example:** Asking questions of five uploaded papers and getting answers with citations.

Contrast with: [Agent Memory](#agent-memory)

#### Spaced Repetition

A review schedule that revisits an item at growing intervals to counter forgetting.

**Example:** Reviewing a definition after one day, three days, a week and then a month.

#### Spiderweb Shape

The layout in the research definition of a PKG, with the user at the center, entities radiating outward and onward links to external sources.

**Example:** Vertices for "my dentist" and "my devices" all reachable from the user's own vertex.

See also: [User-Centered Graph](#user-centered-graph)

#### Starter Vault

A working copy of a vault design, with templates and a few example notes, that someone else can open and use.

#### Study Limitations

The reasons a study's conclusions should be held with care, such as sample, setting, method and who analyzed the data.

**Example:** A small group recruited from a single institution.

#### Study Protocol

The plan written before data collection: the question, participants and their selection, tasks, analysis and handling of privacy and consent.

#### Subgraph

A graph made of some of the vertices and edges of a larger one.

**Example:** Only the notes about one project and the links among them.

#### Subject Predicate Object

The three-part pattern of an RDF statement: the thing described, the property or relationship, and the value or related thing.

**Example:** In "OrderAPI reads OrdersTable", the middle part is "reads".

#### Success Metrics

The measures, agreed in advance, that will show whether an initiative is working.

#### Suggestion Acceptance Rate

The share of suggestions shown that the user accepts.

**Example:** 12 accepted out of 40 shown is 30 percent.

#### Summary Verification

Checking a generated meeting summary against its transcript before relying on it.

**Example:** Finding that an "agreed" deadline was only proposed.

#### Superseding Link

A typed connection from a newer decision record to the older one it replaces, correcting history without erasing it.

**Example:** `supersedes: "[[Run report at midnight]]"`

#### Survey Research

Research that collects answers to set questions from many people.

#### Sync

The process that keeps copies of the same files or notes on several devices consistent.

**Example:** An edit made on a phone appearing on a laptop.

Contrast with: [Backup and Restore](#backup-and-restore)

#### Tacit Knowledge

Know-how that a person uses but has not expressed, and sometimes cannot fully express.

**Example:** Sensing that a negotiation is going badly before being able to say why.

Contrast with: [Explicit Knowledge](#explicit-knowledge)

#### Tag

A short keyword attached to a note, often written with a leading `#`, that groups it with others sharing the keyword.

**Example:** `#decision` on every note that records a choice.

Contrast with: [Folder](#folder)

#### Tag List

The list of all tags in a collection, from which a person chooses one and scans its notes.

**Example:** Opening `#decision` to find a vendor choice.

#### Tag Renaming

Changing a tag everywhere it appears in one operation.

**Example:** Merging `#meetings` into `#meeting` across a vault.

#### Taxonomy

A controlled vocabulary arranged as a hierarchy from general to specific.

**Example:** System contains Service, which contains API.

Contrast with: [Thesaurus](#thesaurus), [Ontology](#ontology)

#### Telemetry

Data that software automatically collects about its own use.

**Example:** Counts of how often a search box is opened.

Contrast with: [Self-Reported Data](#self-reported-data)

#### Template

A reusable skeleton that fills a new note with standard headings and fields.

**Example:** A meeting skeleton with headings for attendees, decisions and actions.

#### Temporal Knowledge Graph

A knowledge graph that records when each fact holds.

**Example:** Ana managed the platform until June; Sam has managed it since.

See also: [Agent Memory](#agent-memory)

#### Terms of Service

The contract that governs a person's use of a service.

**Example:** Clauses on who may use uploaded content and what happens at account closure.

#### Text Extraction

Getting plain text out of another form, such as a PDF, web page, scanned image or audio recording.

**Example:** Reading the words from a photographed whiteboard.

#### Thesaurus

A controlled vocabulary that records preferred, broader, narrower and related connections among its terms.

**Example:** A search for "database" also finds notes filed under "data store".

#### Third-Party Processor

An outside organization that handles data on a user's or organization's behalf.

**Example:** A sync provider, transcription service or AI model provider.

#### Tool Calling

The mechanism by which a model asks for a function to be run and receives the result.

**Example:** A model requesting a note search before answering.

#### Tool Comparison

An evaluation of software products against criteria that follow from the user's needs rather than a count of features.

**Example:** Scoring two note tools on export format, link types, sharing and agent access.

#### Tool Continuity Plan

A written account of what a person will do if a tool becomes unavailable, covering export, backups and a tested alternative.

**Example:** Monthly export to Markdown plus a trial import into a second application.

#### Tool Release Cadence

How often a software product ships new versions; a sign of activity that says nothing about quality by itself.

**Example:** A tool that publishes updates every few weeks.

#### Transclusion

Displaying the content of one note or block inside another by reference, without copying it.

**Example:** A project page that shows the current definition from a glossary note.

#### Tribal Knowledge

What a group relies on but has never written down.

**Example:** Which step in the manual is wrong, and why the old server is still running.

See also: [Tacit Knowledge](#tacit-knowledge)

#### Triple

A single statement made of three parts, a subject, a predicate and an object, that records one fact.

**Example:** OrderAPI, ownedBy, SamRivera.

#### Triple Store

A database built to hold and query three-part RDF statements.

Contrast with: [Graph Database](#graph-database)

#### Two Meanings of PKG

The distinction between the information-retrieval sense of personal knowledge graph (structured data about one person's life, used to personalize assistants) and the note-taking sense (linked-note vaults).

See also: [Personal Knowledge Graph (PKG)](#personal-knowledge-graph-pkg)

#### Type

A declared category of note that defines which properties its members have.

**Example:** A Book category with author, year and rating fields.

#### Typed Link

A link that records what kind of connection it expresses.

**Example:** `supersedes: [[Use nightly export]]` in a decision note.

Contrast with: [Untyped Link](#untyped-link)

#### Typed-Link Convention

A short written agreement on which link types a vault uses and how to write them, so that another person or an agent can follow it.

**Example:** `affects`, `supersedes` and `based_on`, each with its allowed note types.

#### Undirected Edge

An edge with no start or end, joining two vertices in the same way in both directions.

**Example:** Two colleagues joined by "has met".

#### Untyped Link

A link that records that two notes are connected and nothing more.

**Example:** A bare `[[Vendor B]]` in running text.

Contrast with: [Typed Link](#typed-link)

#### Unverified Claim

An assertion with no traceable source, or whose source could not be read.

**Example:** A usage statistic on a blog with no study behind it.

#### URI

A Uniform Resource Identifier: a string that identifies a thing globally.

**Example:** `https://example.org/pkg/OrderAPI`

#### URI Scheme

A link form, `appname://action?parameters`, that opens an application and asks it to do something.

**Example:** A link that opens a particular note in a particular vault.

#### User Count Estimate

A figure for how many people use a product, whose meaning depends on what was counted.

**Example:** Downloads, accounts ever created and monthly active users can differ many times over.

#### User-Centered Graph

A graph organized around one person as the anchor that gives every other entity its relevance.

**Example:** "My manager" has meaning only through its connection to the vertex for "me".

#### Vault

A folder of notes and attachments that a tool treats as one linked collection.

**Example:** An Obsidian user keeps separate work and home vaults.

Contrast with: [Workspace](#workspace)

#### Vault Design

A statement of how a vault is organized and why, covering folders, tags, note types, naming, linking, templates, privacy boundaries, license and format.

#### Vendor Claim

A statement by the seller of a product about that product.

**Example:** "Our AI saves hours every week."

#### Vendor Lock-In

The condition in which leaving a product costs so much that a user stays even when they would rather not.

**Example:** Years of pages whose database views and relations no other tool can read.

#### Version History

A record of earlier states of a file or note, allowing changes to be seen and an older state restored.

**Example:** Recovering a paragraph that an agent overwrote yesterday.

Contrast with: [Backup and Restore](#backup-and-restore)

#### Vertex

A single entity in a graph, such as a concept, person or note. Also called a node.

#### Vocabulary Mapping

Matching terms from one controlled vocabulary to those of another.

**Example:** The tag `#db` to the glossary term *Database*.

#### Vocabulary Reuse

Adopting terms that others have already defined instead of inventing new ones.

**Example:** Using an existing shared name for "Person" and "Organization" in note metadata.

#### Web Clipper

A browser extension that saves a web page, or a selection from it, into a note collection.

**Example:** Saving a vendor's release note with its address and date.

#### Web Service

A programming interface offered over a network using web protocols.

#### Webhook

An address given to a service so that it calls the receiver when something happens, reversing the usual direction of a request.

#### Weekly Review

A scheduled session, often thirty to sixty minutes, for looking back over recent notes and open tasks.

**Example:** On Friday afternoon, linking the week's new notes and closing finished tasks.

#### Whiteboard Canvas

The freeform variant of a canvas, used for sketching and group thinking, with shapes, drawings and grouping.

#### Wiki Link

A link written by putting a note's title in double square brackets.

**Example:** `[[Order API]]`

#### Wiki Schema

The instruction file that tells a model how a model-maintained wiki is organized and what rules to follow.

**Example:** A `CLAUDE.md` or `AGENTS.md` naming page types and linking rules.

See also: [Agent Instruction File](#agent-instruction-file)

#### Wikidata

A free, collaboratively edited knowledge graph run within the Wikimedia movement, in which each item has a permanent identifier.

**Example:** Adding `wikidata: Q84` to a note on London says which London is meant.

#### Work Versus Personal Notes

The line between material that belongs to the job and material that belongs to the person.

**Example:** A design rationale versus a reminder about a family appointment.

See also: [Data Ownership](#data-ownership)

#### Workshop Report

A summary of what was presented and discussed at a meeting of researchers.

#### Workspace

A space on a hosted tool's server, with members and permissions, that holds pages and databases.

**Example:** A team's shared Notion space.

Contrast with: [Vault](#vault)

#### YAML

A data format designed to be read and written by people, using indentation and `key: value` lines.

**Example:** `owner: "[[Sam Rivera]]"`

#### Zettelkasten

A note-taking method in which each idea is written on its own card and linked to related cards. The name is German for "slip box".

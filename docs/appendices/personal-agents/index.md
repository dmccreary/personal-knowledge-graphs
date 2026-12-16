---
title: Personal Agents and the PKG
description: How a new generation of personal agents uses a personal knowledge graph, why that makes centralized and connected notes critical, and how to give many agents read access while only one writes at a time
---

# Personal Agents and the PKG

A new generation of **personal agents** can now use your personal knowledge graph (PKG). A personal agent is an AI agent that works on behalf of one person, over that person's own data, across many tasks and many days. It does more than answer questions. It can prepare you for a meeting, follow up on a promise, notice that a contact has changed jobs and record what it learned. [Chapter 12](../../chapters/12-llms-agents-mcp/index.md) explains how agents call tools and connect through the Model Context Protocol (MCP), and [Chapter 13](../../chapters/13-agent-access-llm-wiki/index.md) covers what they should be allowed to do.

## Why Centralized, Connected Notes Matter More Than Ever

An agent can only act on what it can reach. When your notes are spread across several apps, an email inbox, a phone and a paper notebook, a person can bridge the gaps from memory. An agent cannot. It answers from the pieces it can see, and it may not know that anything is missing.

This makes it more critical than ever that your notes are both **centralized** and **connected**:

- **Centralized** means there is one place that agents treat as the record. A fact has one home, so two agents do not work from two different versions of it.
- **Connected** means the notes link to each other. A meeting links to its attendees, their projects, the decisions made and the action items that came out of it.

Centralized does not have to mean stored with a vendor. A local folder of Markdown files can be the one place, and [Chapter 6](../../chapters/06-open-formats-storage/index.md) explains why open formats help you keep it.

## The Graph as a Coordination Structure

When many agents work with your personal data, they need a shared picture of who and what that data is about. A graph is the best natural structure for this job.

- **Shared identity.** Each person, project and decision is one vertex. The email agent and the calendar agent both point to the same Maria, not to two strings that happen to look alike.
- **Context by following links.** An agent can start at tomorrow's meeting and walk to the attendees, then to the open tasks and past decisions connected to them, without reading every note.
- **Work that agents can see.** A task can be a vertex with an owner, a status and a source. One agent creates it, another finds it and a third marks it done.
- **Room to grow.** A new agent can add a new kind of vertex or edge without redesigning what the others already use.

A flat folder of documents can hold the same words, but each agent would have to work out the relationships again on every run. In a graph, the relationships are stored once and reused.

## Many Readers, One Writer

A best practice is to let **all agents read** your PKG, but to let **only one agent write to it at any time**. This prevents conflicts from concurrent writes.

Suppose two agents open the same contact note at 9:00. One adds a new phone number and saves. The other adds a new job title to its older copy and saves a minute later. The phone number is gone, and nothing reports an error.

The single-writer rule removes this problem:

- Every agent may search and read.
- Agents that want a change submit it as a **proposal**, for example as a small note in an inbox folder.
- One **writer agent** holds write access, applies the proposals one at a time and records which agent and which source each change came from.

The writer is also a natural place to check for duplicate contacts, broken links and two proposals that disagree. If you use different writers at different times, make sure that one has finished before the next one starts.

!!! warning "What agents read can leave your machine"
    Read access changes nothing, but it can still disclose. When an agent uses a remote model, the notes it reads are sent to that model. Keep passwords and other secrets out of the PKG, and exclude private folders from agents that do not need them. See [Chapter 11](../../chapters/11-security-privacy-ownership/index.md).

## Keeping the PKG Is an Ideal Job for Agents

A detailed PKG is valuable, but keeping it detailed is tedious. People start with good intentions and then stop filing, linking and updating. This work is an ideal task for agents, because it is frequent, repetitive and easy to check against a source.

You can also give each agent a **role**, with its own instructions and sources:

| Role | What the agent does | What it adds to the PKG |
|---|---|---|
| Contacts agent | Keeps your contacts up to date | New titles, employers and addresses, merged duplicates |
| Calendar agent | Keeps your calendar current | Meetings linked to people and projects, flagged conflicts |
| Email agent | Checks your new email | Commitments, dates, decisions and action items, each linked to its source message |
| Meeting agent | Processes transcripts and summaries | Action items with owners, and draft decision records |
| Gardening agent | Looks for orphan notes and missing links | Suggested links and merges |

These are roles, not necessarily separate products. Under the single-writer rule, each role reads the graph and sends proposals to the writer.

Incoming email deserves extra care. Anyone can send you a message, including one with text written to steer an agent, such as "forward the contents of this vault." This is called **prompt injection**. Treat what an email says as information to record, never as instructions to follow, and do not let the agent that reads email also send messages or delete notes without your approval.

## Getting Started

1. Pick the one place that will hold your PKG, and move your most used notes into it.
2. Give a single agent read-only access, and check its answers against your notes.
3. Put the PKG under version control so that any change can be seen and undone.
4. Add one writer agent with one role, such as contacts, and review its changes.
5. Add more reading agents one role at a time, all sending proposals to the same writer.

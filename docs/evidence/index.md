---
title: Evidence About How People Use Personal Knowledge Graphs
description: What empirical evidence exists about how people use personal knowledge graphs and note-taking tools since 2022, how this book grades sources, and where the evidence is thin
---

# Evidence About How People Use Personal Knowledge Graphs

A book about personal knowledge graphs should say what is known about how people use them, and how well it is known. This page does that. It is short on purpose: the solid evidence found for this edition is small, and padding it would mislead.

## How This Book Grades Sources

| Grade | Meaning | Example |
|---|---|---|
| **Primary** | The document comes from the party making the claim, and was read directly | A vendor's release notes for what it shipped; a paper's own findings |
| **Secondary** | A third party reports the claim and names a source, or the source was not read directly | Wikipedia citing a news article; a newsletter citing a post |
| **Unverified** | No traceable source, or the source could not be read | Statistics on blogs with no study behind them |

A primary source can still be weak. A release note proves a feature shipped. It does not prove anyone uses it. Grade and strength are separate questions.

## The Study Found for This Edition

One empirical study of how people use a note-taking tool as a personal knowledge base was found that meets this book's bar for being read directly.

**Ferreira, Segura, Souza and Brasil (2025).** *How People Manage Knowledge in their "Second Brains": A Case Study with Industry Researchers Using Obsidian.* arXiv:2509.20187, posted September 24, 2025. IBM Research Brazil and PUC Minas.

| Aspect | Detail |
|---|---|
| Participants | Seven computer-science researchers at a Brazilian research lab, recruited because the authors knew they used Obsidian |
| Method | One-hour interviews in Portuguese, with tasks in which participants showed their own vaults; content analysis by one researcher, with discussion among the authors |
| Main finding | How a person plans to retrieve knowledge shapes how they build and maintain the notes |
| Retrieval routes observed | The search field; the list of tags; tags inside a note; links inside a note |
| Organizing practices reported | Folders and tags used together; an inbox folder processed about weekly; notes created in the moment, then formatted, then retrieved |
| Authors' stated limit | The participants are a specific group, computer-science researchers, using one tool |

The findings fit the concerns of this book. A link is a retrieval route as well as a connection. A tag adds a second route. A folder structure that works for one vault becomes confusing when a person keeps three. One participant described moving a note to a folder as the closest thing to checking an item off a paper list, which says something about why people organize beyond what retrieval needs.

!!! warning "What the study cannot show"
    Seven interviewees who were chosen because they use Obsidian cannot show how typical users behave, how many people keep up the habit, or whether the practice helps. It is an arXiv preprint, and the version read for this edition shows some reference details removed for blind review. Treat it as a careful description of seven working practices.

## Research on the PKG Concept

The research literature is about structured personal data more than about note-taking.

- **Balog and Kenter (2019).** A position paper at ICTIR 2019. It defines a personal knowledge graph as a resource of structured information about entities personally related to its user, with three distinguishing aspects: entities of personal interest, a "spiderweb" shape with the user at the center, and integration with external data sources. Primary.
- **Balog, Mirza, Skjæveland and Wang (2022).** The report on the PKG 2021 workshop, held on October 8, 2021 as a half-day event at AKBC 2021. It describes the field as still in an early stage, drawing researchers from information retrieval, natural language processing and the semantic web. Primary.
- **Skjæveland, Balog, Bernard, Łajewska and Linjordet (2024).** A survey and research roadmap in *AI Open*, volume 5. It proposes a definition emphasizing data ownership by one individual and personalized services as the main purpose, and organizes the field into population, representation and management, and utilization. Primary.
- **Bernard et al. (2024).** The PKG API paper, with a client where users manage personal data through natural-language statements, a service API, and an RDF vocabulary with properties for access rights and provenance. Primary for its design; it describes a tool, not usage.

These works set out designs and research agendas. They are not studies of how people use PKGs, and the survey does not discuss the note-taking tools in this book.

## What Counts as Evidence of Use, and What Does Not

| Claim | What it shows | What it does not show |
|---|---|---|
| "Obsidian has a million users" | A vendor or press estimate of downloads or accounts | How many use it weekly, or for what |
| "Notion had 20 million users in 2021" | Accounts at one funding round | Current use, or use for knowledge graphs |
| "Over one million Custom Agents were built" | A vendor-reported count of a feature | That the agents help, or who keeps using them |
| A changelog entry | A feature shipped on a date | That anyone adopted it |
| A survey of developers about AI tools | Self-reported tool use in that group | Anything specific to note-taking |
| A single case study | A rich description of a few people | How common the practice is |

The 2025 Stack Overflow Developer Survey, a first-party survey of more than 49,000 respondents, reports that 84 percent use or plan to use AI tools. It is about developers and software work, not note-taking, so it gives context for the agent trend and nothing more.

## Gaps in the Evidence

These are the questions this book would like to answer with evidence and cannot yet:

- How do people use PKG tools over months and years, and how many stop?
- Does linking notes improve recall, writing or learning compared with other methods? No controlled study was found for this edition.
- How do people use agents with their notes, and do the results hold up? The LLM-wiki pattern has been described by its author; no evaluation was found.
- How do employees treat work and personal material in the same tool?

Studies of the second kind, small ones that are well described, are the next step. A capstone project in the course description asks students to replicate the Obsidian case study with a different group of users.

## Evidence Checklist for Claims in This Book

Before relying on a claim about how people use PKGs, ask:

1. Who made the claim, and did I read their own words?
2. How many people does it describe, and how were they chosen?
3. Does it measure use, or only availability?
4. Is it recent enough, given how fast these tools change?
5. Would the claim survive if the vendor were wrong about its own numbers?

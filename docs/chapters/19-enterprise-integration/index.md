---
title: "Enterprise Integration of Personal Knowledge Graphs"
description: "Connecting personal graphs to an enterprise knowledge graph: canonical entities, master data, the merge problem, governance, enterprise search and sharing"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:02:37"
version: 1.11
---

# Enterprise Integration of Personal Knowledge Graphs

## Summary

This chapter covers enterprise integration of personal knowledge graphs: the PKG to enterprise knowledge graph integration, the merge problem and conflict resolution, canonical entities and master data, stewardship and governance, enterprise search, and sharing permissions. It ends on the line between work and personal notes. After it, students can describe where an integration loses information.

## Concepts Covered

This chapter covers the following 11 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Enterprise Integration | 14 |
| PKG to EKG Integration | 13 |
| Enterprise Search | 4 |
| Merge Problem | 5 |
| Conflict Resolution | 1 |
| Canonical Entity | 6 |
| Master Data | 5 |
| Governance | 5 |
| Data Stewardship | 4 |
| Work Versus Personal Notes | 4 |
| Sharing Permission | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 9: Importing, Exporting and Mapping Notes](../09-import-export-mapping/index.md)
- [Chapter 11: Security, Privacy and Ownership of Personal Knowledge](../11-security-privacy-ownership/index.md)
- [Chapter 18: Knowledge Management Programs and Change](../18-km-programs-change/index.md)

---

!!! mascot-welcome "Many little webs, one big one"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, across 500 people who all named the same server differently? This is the problem that started the whole inquiry behind this book. By the end of this chapter you will point to where an integration loses information, and say what to do about it.

Chapter 18 made the case for sharing. This chapter is about the mechanics and the judgment involved in connecting personal graphs to an enterprise knowledge graph without flattening what makes each useful.

## Enterprise Integration

**Enterprise integration** is connecting an organization's systems so that information can flow and be used across them. Directory, ticketing, document, product and customer systems each hold part of the picture, under their own names and identifiers. A knowledge graph is one way to relate them.

**PKG to EKG integration** is the specific case of letting knowledge from personal graphs contribute to the shared one, and letting the shared one help people as they write. It runs in two directions:

| Direction | What moves | Example |
|---|---|---|
| EKG to PKG | Names, types, definitions, identifiers | Autocomplete offers the official system name |
| PKG to EKG | Selected notes and relationships, with provenance | A team publishes a fix linked to the system |

Start with the first. It gives the writer something useful immediately, takes nothing from them and causes their notes to use shared identifiers, which makes later publishing far easier.

The second direction should be **publish by choice**: the author selects a subgraph, sees exactly what will leave, and submits it. Silently harvesting private notes would break the trust on which note-taking depends.

## Canonical Entities and Master Data

A **canonical entity** is the single agreed record that stands for a real-world thing, with a stable identifier that other records point to. "Order API," "orders service" and "OAPI" in three people's vaults should all resolve to one.

**Master data** is the core, shared, relatively stable data about the things the organization runs on: people, products, customers, systems, locations. It is maintained deliberately, with named owners. Canonical entities for a PKG integration usually come from master data, so prefer the existing directory or catalog to a new list.

A personal note can keep its own title and aliases and simply record the link:

```yaml
---
title: orders service (the flaky one)
canonical: https://graph.example.org/id/sys-0042
---
```

The author's wording stays theirs. The graph knows which system is meant.

## The Merge Problem

The **merge problem** is what goes wrong when knowledge built separately is combined. It is more than duplicate records. A note that made sense in one graph depends on neighbors that may not come with it.

Worked example. Priya publishes one note to the team's graph:

```text
Title: Fix for report timeouts
Body:  Use the [[Read replica]]. Do not run it before [[month close]].
       Ask [[Sam]] (see [[my doubts about vendor tooling]]).
```

| Link | What happens on publishing | Good resolution |
|---|---|---|
| Read replica | A shared note exists under this name | Link to the canonical entity |
| month close | Priya's private note; no shared equivalent | Publish it too, or replace with a short definition |
| Sam | Three people are called Sam | Resolve to the directory entry |
| my doubts about vendor tooling | Private opinion; the title itself reveals it | Remove the link before publishing |

Copying the text alone leaves broken links. Copying every linked note drags in more links, and more private material, and so on. The author's earlier work on this problem, in the [appendix](../../appendices/chapter-14/index.md), suggests that material meant for a team is often best written in the shared space from the start. The price is that the group's way of organizing may not be the author's.

!!! mascot-thinking "Meaning lives in the neighbors"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A note cut from its graph is like a sentence cut from its conversation. Ask what a stranger needs around it, then decide which neighbors to bring, replace or leave.

## Conflict Resolution

**Conflict resolution** is deciding what the shared graph says when sources disagree: two owners for one system, two definitions of one term, two edits to one record. Possible rules include trusting a designated source for each property, preferring the newest, asking a steward or keeping both with their provenance. Keeping both is often right for opinions and wrong for facts that drive action, such as who is on call. Write the rule down per property, because "newest wins" is a poor way to settle a definition.

#### Diagram: Private to Shared Merge Simulator

<iframe src="../../sims/private-to-shared-merge/main.html" width="100%" height="834px"></iframe>

[Run Private to Shared Merge Simulator Fullscreen](../../sims/private-to-shared-merge/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Private to Shared Merge Simulator</summary>
Type: graph-model
**sim-id:** private-to-shared-merge<br/>
**Library:** vis-network<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge the right action for each of five links when a private note is published to a shared graph.

**Prerequisites:** canonical entity, merge problem, private and shared notes (sections above).

**Evidence of Mastery:** For each link the learner chooses an action. An action is correct when it matches the table. Mastery is 4 of 5.

**Misconceptions:** (1) Publishing should bring along every linked note. (2) A removed page cannot leak anything through its title.

**Instructional Rationale:** Judging each link against privacy and meaning exposes the trade-off that bulk copying hides.

**Content:**

The private note "Fix for report timeouts" links to five notes.

Actions: "Link to shared entity", "Publish the target too", "Replace with a short definition", "Remove the link".

| Link target | Facts about the target | Correct action | Why (shown as feedback) |
|---|---|---|---|
| Read replica | A canonical shared entry exists | Link to shared entity | No need to copy |
| Sam | Three Sams in the directory; this is Sam Rivera | Link to shared entity | Resolve to the right identifier |
| month close | Private note; a two-line neutral definition would do; it links to six private notes | Replace with a short definition | Keeps the meaning without dragging links |
| Timeout runbook | Private note written for the team, no private links | Publish the target too | Readers need it and it is safe |
| my doubts about vendor tooling | Private opinion | Remove the link | The title alone discloses it |

**Provenance:** Synthetic notes; labeled "illustrative".

**Rules:** One action per link. Publishing a target adds its links to the graph shown, so the learner sees what would follow.

**Learner Activity:**

1. The learner reads each target's facts.
2. The learner chooses an action.
3. The sim shows the shared graph that results, marking broken links and disclosures.

**Feedback:** One attempt per link with the reason, then a "Publish preview" listing what will leave. Score "n of 5".

**Starting State:** The private graph with "What will your team see when you press publish?"

**Chapter Anchors:** Copying text alone breaks links; copying everything drags in private material.
</details>

## Governance and Data Stewardship

**Governance** is the system of decision rights and rules for shared data and knowledge: who may define terms, who approves changes, what standards apply and how disputes are settled. **Data stewardship** is the day-to-day work of looking after a set of data: keeping definitions accurate, merging duplicates, answering questions. A steward is a named person with time allotted to do it.

Govern the shared graph firmly and the personal graphs lightly. Rules that reach into private notes slow capture, and a graph nobody writes in has nothing to integrate.

| Area | Personal graph | Shared graph |
|---|---|---|
| Naming | Author's choice | Agreed names with aliases |
| Types | Optional | Required, from a short list |
| Changes to definitions | At will | Proposed, reviewed by a steward |
| Deletion | At will | Deprecate; keep the identifier |

## Enterprise Search

**Enterprise search** is finding information across an organization's many sources from one place, while respecting each user's permissions. A graph improves it: a query for a system can follow links to its owner, incidents and decisions, including ones that never use its name. Two cautions apply. Results must be filtered by the *searcher's* permissions at query time, including in counts, previews and any AI-written summary. And poor or stale notes surface as readily as good ones, so show the author, date and whether a steward has reviewed the item.

## Sharing Permissions and the Work and Personal Line

A **sharing permission** is the grant that lets a particular role or person see or change a particular item. Grant to named groups and not individuals, so that changes in team membership do not require changing every grant.

**Work versus personal notes** is the line between material that belongs to the job and material that belongs to the person. It is rarely clean: a meeting note may carry a private reflection, a technique learned at work feels like your own skill. Draw it before integrating:

1. Keep separate vaults or clearly separate areas, so that the default is safe.
2. Let nothing flow to shared systems without an explicit action.
3. State in policy what the organization may access, what happens at departure and what stays private.
4. Do not index personal areas in enterprise search.

Employment agreements and law decide the legal position, as Chapter 11 noted. A clear policy decides whether people will write anything honest at all.

!!! mascot-warning "Previews leak too"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A search result snippet or an agent's summary can quote a note the reader may not open. Test integrations by signing in as a low-permission user and searching for something sensitive.

## Key Takeaways

- Flow names and identifiers to writers first; publish from personal graphs only by choice.
- Canonical entities, drawn from master data, let different wording mean the same thing.
- Publishing a note raises decisions about every link it carries.
- Settle conflicts by a stated rule per property.
- Govern the shared graph, leave personal ones light, and filter search by permission.

!!! mascot-celebration "The big web holds"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now trace what is lost or leaked when a private note goes public, and design around it. That was the hard one, and you got to the node of the matter.

[See Annotated References](./references.md)

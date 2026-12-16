---
title: "Decision Records, Decision History and Decision Prediction"
description: "Decision records and their fields, decision histories and superseding links, decision queries, and building and testing decision predictions"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:00:09"
version: 1.11
---

# Decision Records, Decision History and Decision Prediction

## Summary

This chapter covers the decision record and its fields: context, options considered, rationale, owner, status and outcome. It covers how records link into a decision history with superseding links, how to query a history, and how a prediction is built, compared with a baseline and evaluated. After it, students can write a decision record and query a small history.

## Concepts Covered

This chapter covers the following 17 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Decision Record | 29 |
| Decision History | 16 |
| Decision Context | 1 |
| Options Considered | 1 |
| Decision Rationale | 2 |
| Decision Owner | 1 |
| Decision Status | 2 |
| Superseding Link | 1 |
| Decision Outcome | 1 |
| Decision Log | 1 |
| Decision Timeline | 1 |
| Decision Query | 1 |
| Prediction Baseline | 7 |
| Decision Prediction | 4 |
| Prediction Evaluation | 2 |
| Prediction Explanation | 1 |
| Decision Template | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../05-property-graphs-queries/index.md)

---

!!! mascot-welcome "Why on earth did we do that?"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and who decided it? Organizations remember *what* they did far better than *why*, which leads to meetings that could be titled "Déjà Hoot." By the end of this chapter you will write a decision record, query a history of them and test a prediction honestly.

Chapter 14 turned meetings into decisions. This chapter treats a decision as a first-class note, links decisions over time and asks what such a history can and cannot predict.

## The Decision Record

A **decision record** is a note about one decision. It captures what was chosen and enough of the circumstances that someone later can judge whether the choice still makes sense. A **decision template** is the reusable skeleton that makes records consistent.

| Field | Question it answers | Why it matters |
|---|---|---|
| Context | What situation forced a choice? | Tells a reader whether the situation still holds |
| Options considered | What else was on the table? | Stops rejected ideas being rediscovered as new |
| Decision | What was chosen? | The statement itself |
| Rationale | Why this one? | The part most often lost |
| Owner | Who is accountable? | Gives someone to ask |
| Date | When? | Orders the history |
| Status | Proposed, accepted, superseded? | Says whether to follow it |
| Outcome | What happened afterward? | Lets you learn, and predict |

The **decision context** is the facts, constraints and pressures at the time. **Options considered** lists the real alternatives, each with a line on why it was or was not chosen. The **decision rationale** states the reasons, including what was traded away. The **decision owner** is one named person, since a group as owner is in practice no one. **Decision status** is a value from a short fixed list. The **decision outcome** is added later, and is what most record-keeping skips.

Worked example, written from the meeting in Chapter 14:

```markdown
---
type: decision
id: D-012
status: accepted
date: 2026-12-08
owner: "[[Sam Rivera]]"
based_on: ["[[2026-06-09 Incident review]]"]
affects: ["[[Order API]]", "[[Reporting job]]"]
---
# D-012 Run the nightly report on a read replica

## Context
The nightly report locks the orders table and the order API times out.

## Options considered
1. Read replica: isolates reporting; costs one replica.
2. Move the report to a later hour: free, but orders arrive all night.
3. Rewrite the report query: unknown effort.

## Rationale
The replica removes the lock entirely and fits this quarter's budget.
We accept that report data may be a few minutes old.

## Outcome
(to be recorded after one month)
```

Ten minutes of writing here saves the argument that would otherwise happen next spring. Write the rationale in plain sentences, and include the cost accepted, because a reason without a trade-off is usually incomplete.

!!! mascot-tip "Set a date to come back"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When you write a record, add a calendar reminder to fill in the outcome. An empty Outcome section never reminds anyone of anything.

## Decision Logs, Histories and Timelines

A **decision log** is a simple chronological list of decisions, often one line each. It is cheap and answers "what did we decide in March?"

A **decision history** is the linked set of records over time, with relationships among them and to the people, projects and notes they relied on. It answers *why* something was decided and *what depended on it*. The important relationships are:

- `supersedes`: this decision replaces an earlier one
- `based_on`: this decision relied on a note or an earlier decision
- `affects`: this decision changes a project, system or person's work

A **superseding link** is how history is corrected without being erased. Do not edit an old record to say something new. Write a new record that supersedes it and change the old one's status to *superseded*. The old reasoning stays readable, which is the point. A **decision timeline** displays the records in date order, so that the sequence of changes can be seen.

!!! mascot-thinking "Never overwrite the past"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A record that is edited to match today's view tells you only today's view. The chain of superseded decisions is how you see *learning*, not just the latest answer.

## Worked Example: A History of Three Records

Records become a history when they point at each other. Here are three, abbreviated, from one project over a year. All details are illustrative.

| Id | Date | Decision | Status | Links |
|---|---|---|---|---|
| D-004 | 2026-02-10 | Run all reports at 02:00 on the primary database | superseded | affects Reporting job |
| D-012 | 2026-12-08 | Run the nightly report on a read replica | accepted | supersedes D-004; based_on Incident review |
| D-013 | 2026-12-10 | Point the dashboard at the replica | accepted | based_on D-012; affects Dashboard |

Read the table as answers to three questions.

**Why does the dashboard read from a replica?** Follow `based_on` from D-013 to D-012, then from D-012 to the incident review. The chain ends at an event.

**Was the 02:00 run a mistake?** D-004 is still there, with its rationale. Suppose it said that overnight traffic was negligible. That was reasonable then. What changed was the traffic, and the two records side by side show it.

**What must be revisited if the replica is dropped?** Follow `based_on` backward into D-012: D-013 depends on it. In a history of three records you can see this. In a history of three hundred you run the query below.

One habit keeps a history usable: add the links when the record is written. The author of D-013 knows today that it rests on D-012. A year from now, reconstructing that link means reading every record and guessing, and the guess will usually be a matter of dates and similar words and not of real dependence.

## Querying a History

A **decision query** is a graph query over the history. With records loaded as `Decision` vertices, the pattern syntax of Chapter 5 answers questions that a list cannot.

Which decisions depended on one that has since been replaced?

```cypher
MATCH (d:Decision)-[:BASED_ON]->(old:Decision)<-[:SUPERSEDES]-(new:Decision)
WHERE d.status = 'accepted'
RETURN d.id, old.id, new.id
```

This returns accepted decisions that rest on a foundation that moved, which is a review list. To follow the chain further back, use a variable length:

```cypher
MATCH (:Decision {id: 'D-020'})-[:BASED_ON*1..]->(earlier:Decision)
RETURN DISTINCT earlier.id, earlier.status
```

#### Diagram: Decision History Explorer

<iframe src="../../sims/decision-history-explorer/main.html" width="100%" height="784px"></iframe>

[Run Decision History Explorer Fullscreen](../../sims/decision-history-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Decision History Explorer</summary>
Type: graph-model
**sim-id:** decision-history-explorer<br/>
**Library:** vis-network<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine a six-decision history and identify which accepted decisions need review after one of their foundations is superseded.

**Prerequisites:** decision record, decision history, supersedes, based_on, status (sections above).

**Evidence of Mastery:** For three scenarios the learner selects the decisions needing review. A selection is correct when it equals the table. Mastery is 3 of 3 within two attempts.

**Misconceptions:** (1) Only direct dependents need review. (2) A superseded decision should be deleted.

**Instructional Rationale:** Tracing dependencies through a chain requires analyzing the structure of the history.

**Content:**

| Id | Decision | Status | Based on |
|---|---|---|---|
| D1 | Keep all data in the EU | accepted | none |
| D2 | Reject vendor B | accepted | D1 |
| D3 | Choose vendor A | accepted | D2 |
| D4 | Run reports on a replica | accepted | none |
| D5 | Move finance export to the replica | accepted | D4 |
| D6 | Build export dashboard | proposed | D5 |

| Scenario | Superseded decision | Accepted decisions needing review | Why |
|---|---|---|---|
| 1 | D1 | D2, D3 | D2 rests on D1 and D3 rests on D2 |
| 2 | D4 | D5 | D6 depends on it but is only proposed |
| 3 | D2 | D3 | D1 is upstream and unaffected |

**Provenance:** Synthetic decisions; labeled "illustrative".

**Rules:** A decision needs review when it is accepted and reaches the superseded one by one or more based_on links.

**Learner Activity:**

1. The learner reads records by selecting them.
2. For each scenario the learner selects the decisions to review.
3. The sim traces the based_on chains.

**Feedback:** Two attempts. Hint after a miss: "Follow based_on more than one step, and check status." Then the answer and reason.

**Starting State:** The history with scenario 1 and "The EU rule has changed. What else must we reopen?"

**Chapter Anchors:** Superseding keeps the old record; status changes to superseded.
</details>

## Predicting Decisions

**Decision prediction** uses a history to estimate what a new decision, or its outcome, is likely to be. It might estimate which option a team will pick, or whether a change of a certain kind will meet its date. A prediction needs records that include the situation's features *as known before the decision*, the choice made and, for outcome prediction, what happened.

Before judging any prediction, set a **prediction baseline**: the result of the simplest possible method. The usual one is *always guess the most common answer*. A method that does not beat it has learned nothing useful.

**Prediction evaluation** is testing predictions on decisions that were not used to build the method, ideally ones made *later* than those it learned from. Testing on the same records, or letting information recorded after the decision slip into the inputs, produces impressive and worthless scores.

Worked example with illustrative numbers. A team has 40 past "build or buy" decisions. In 28 they bought.

| Quantity | Value |
|---|---|
| Records used to build the method | first 30 |
| Records held back to test | last 10 |
| "Buy" among the 10 test records | 7 |
| Baseline (always "buy") correct | 7 of 10 |
| Proposed method correct | 8 of 10 |

The method scores 80 percent, which sounds good, against a baseline of 70 percent. The difference is *one decision* in ten. On so few cases it could easily be luck, and a team that reorganized halfway through the history may no longer decide as it did. The honest report is "no convincing evidence yet that this beats guessing."

A **prediction explanation** says why a prediction was made, for example by listing the most similar past decisions with their rationales. It lets a person reject a prediction that rests on a resemblance that does not matter. An explanation describes the method's reasoning; it does not show that the prediction is right.

## Limits and Risks

A personal or team history is small, so predictions from it are uncertain. It also records what people *wrote down*, not everything they weighed. And it can harden habits: if past choices were unfair or mistaken, a method that imitates them recommends more of the same. Predictions about people, such as who will be chosen, raise fairness and privacy concerns that accuracy figures do not address. Use a prediction as a prompt to examine a decision, never as the decision.

## Key Takeaways

- A decision record holds context, options, decision, rationale, owner, date, status and outcome.
- A log lists decisions; a history links them, and superseding preserves the past.
- Graph queries find decisions resting on reversed foundations.
- A prediction must beat a simple baseline on later, held-back records.
- Small histories give weak evidence; say so.

!!! mascot-celebration "Institutional memory, installed"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write a record someone will thank you for, trace what depends on what and call out a prediction that only beats guessing by luck. Very wise, and I should know.

[See Annotated References](./references.md)

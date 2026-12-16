---
title: "Decision History Explorer"
description: "Examine a six-decision history and identify which accepted decisions need review when one of their foundations is superseded."
image: sims/decision-history-explorer/decision-history-explorer.png
og:image: sims/decision-history-explorer/decision-history-explorer.png
twitter:image: sims/decision-history-explorer/decision-history-explorer.png
social:
   cards: false
status: built
library: vis-network
bloom_level: Analyze
---

# Decision History Explorer

<iframe src="main.html" height="784px" width="100%" scrolling="no"></iframe>

[Run the Decision History Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 15: Decision Records, Decision History and Decision Prediction](../../chapters/15-decision-records/index.md){ .md-button }

The learning content is in the data at the top of `decision-history-explorer.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/decision-history-explorer/main.html"
        height="784px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A decision record captures one decision, its status and the earlier decisions it is **based on**. Linked together, the records form a decision history. When a decision is superseded, its record is kept and its status changes to *superseded*. Every accepted decision that rests on it, directly or through a chain, now needs review.

This MicroSim shows a synthetic history of six decisions:

| Id | Decision | Status | Based on |
|---|---|---|---|
| D1 | Keep all data in the EU | accepted | none |
| D2 | Reject vendor B | accepted | D1 |
| D3 | Choose vendor A | accepted | D2 |
| D4 | Run reports on a replica | accepted | none |
| D5 | Move finance export to the replica | accepted | D4 |
| D6 | Build export dashboard | proposed | D5 |

Arrows point from a decision to the decision it is based on. In each of three scenarios one decision is superseded. Click the decisions that need review and check your selection. A decision needs review when it is **accepted** and reaches the superseded decision by **one or more** based_on links.

### Controls

- **Decisions:** click a decision to read its record and to add it to (or remove it from) your selection.
- **Check my selection:** compares your selection with the decisions that need review. Two attempts per scenario.
- **Next scenario and See my score:** move on after a scenario is resolved.
- **Reset:** returns to scenario 1.
- **Navigation buttons:** pan and zoom the graph. Scrolling the page never zooms it.

### Good to Know

- Mastery is 3 of 3 within two attempts each.
- After a scenario is resolved, the chains that reach the superseded decision are traced in orange.
- The decisions are synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **examine** a six-decision history and identify which accepted decisions need review after one of their foundations is superseded. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

12 minutes

### Prerequisites

- Decision record, decision history, supersedes, based_on and status, from Chapter 15.

### Activities

1. **Read (3 min).** Click each decision and read its record. Which decisions have no foundation?
2. **Trace (6 min).** Work through the three scenarios. For each, follow every based_on chain back to the superseded decision.
3. **Discuss (3 min).** Why keep the superseded record instead of deleting it? What would a later reader lose?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. D1 is superseded. Why does D3 need review when it is not based on D1? *(It is based on D2, which is based on D1.)*
2. D4 is superseded. Why is D6 not reopened? *(It is only proposed; there is no accepted decision to review.)*
3. D2 is superseded. Why is D1 unaffected? *(It is upstream; nothing about D1 depended on D2.)*

### Connection to the Chapter

[Chapter 15](../../chapters/15-decision-records/index.md) introduces decision records, their status values and the based_on and supersedes links that turn them into a history.

## References

1. [Architectural decision](https://en.wikipedia.org/wiki/Architectural_decision). Wikipedia. Architecture decision records and how teams document their decisions.
2. [Dependency graph](https://en.wikipedia.org/wiki/Dependency_graph). Wikipedia. Graphs of what depends on what, and how changes propagate.
3. [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure). Wikipedia. Everything reachable through one or more steps.

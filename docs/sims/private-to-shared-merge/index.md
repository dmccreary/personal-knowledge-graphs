---
title: "Private to Shared Merge Simulator"
description: "The learner will judge the right action for each of five links when a private note is published to a shared graph."
status: scaffold
library: vis-network
bloom_level: Evaluate
---

# Private to Shared Merge Simulator



<iframe src="main.html" width="100%" height="604"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 19: Enterprise Integration of Personal Knowledge Graphs](../../chapters/19-enterprise-integration/index.md).

```text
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
```

## Related Resources

- [Chapter 19: Enterprise Integration of Personal Knowledge Graphs](../../chapters/19-enterprise-integration/index.md)

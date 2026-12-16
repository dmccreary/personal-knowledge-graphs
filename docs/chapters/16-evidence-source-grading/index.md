---
title: "Evidence and Source Grading"
description: "Evidence and the three source grades, applied to vendor claims, preprints, user counts, release notes and telemetry, ending in an evidence table"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:00:42"
version: 1.11
---

# Evidence and Source Grading

## Summary

This chapter teaches the three evidence grades used in this book and applies them to vendor claims, user-count estimates, release notes and telemetry. It separates what a feature shows from what adoption shows. After it, students can build a source-graded evidence table for a claim about a note-taking tool.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Evidence | 90 |
| Primary Source | 18 |
| Secondary Source | 9 |
| Unverified Claim | 9 |
| Source Grading | 8 |
| Vendor Claim | 2 |
| Preprint | 2 |
| Peer Review | 1 |
| Adoption | 14 |
| Feature Versus Adoption | 1 |
| User Count Estimate | 1 |
| Position Paper | 3 |
| Workshop Report | 1 |
| Research Agenda | 1 |
| Evidence Table | 5 |
| Telemetry | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 8: Obsidian, Roam Research, Notion and Tool Releases](../08-obsidian-roam-notion/index.md)

---

!!! mascot-welcome "Says who?"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and how do we know? This subject is rich in confident numbers and poor in places they came from. By the end of this chapter you will grade a source and build an evidence table that survives a skeptical colleague.

The previous chapters stated many things about tools and practice. This chapter is about how much to believe such statements. The method is small: find where a claim came from, ask what it actually measured and record both.

## Evidence

**Evidence** is information that bears on whether a claim is true. The same item can be strong evidence for one claim and no evidence for another, so evidence is always evidence *for something*. A vendor's changelog is excellent evidence that a feature shipped on a date. It is no evidence that the feature saves anyone time.

So the first step is to write the claim precisely. "Obsidian is popular" cannot be tested. "Obsidian had about one million users in 2023" can. Then ask what would have to be observed for the claim to be true, and whether anyone observed it. Four questions do most of the work:

1. Who says so?
2. How would they know?
3. What exactly was counted or observed?
4. What do they gain if you believe it?

Worked example. Claim: "Linking your notes improves memory." Who says so matters: a product page, a blog and a controlled study are very different speakers. A product page cannot know this without a study; it has a reason to want you to believe it; and "improves memory" does not say which memory, compared with what, after how long. For this edition no controlled study of the question was found, so the honest entry is *unverified*. That is not the same as false.

## Worked Example: Tracing One Number

Suppose a slide in a meeting says: *"Obsidian has five to ten million users."* Grading it takes a few minutes and four steps.

**Step 1: Sharpen the claim.** "Users" is undefined. Does it mean people who ever downloaded it, or people who use it each month?

**Step 2: Follow the source back.** The slide cites a blog. The blog cites another blog. Those third-party blogs attribute the figure to an informal post by the company's CEO on Mastodon in July 2025. For this book, that post was not read.

**Step 3: Grade what you actually have.** You have third parties reporting a post you have not seen, and no statement of what was counted. The grade is secondary at best and unverified as to method.

**Step 4: Write down what would settle it.** Reading the post would move the claim to primary, and would show whether it was a measurement or a guess. A definition of "user" and a time period would be needed before the figure could be compared with anyone else's.

The honest sentence for the slide is then: *"Third-party sites report a figure of five to ten million, attributed to an informal statement by the company; the method is not given."* It is longer and less exciting, and it cannot embarrass you.

## The Three Grades

This book uses three grades.

A **primary source** comes from the party making the claim and was read directly: a vendor's release notes for what it shipped, a paper's own findings, a company's announcement about its own shutdown. A **secondary source** is a third party reporting the claim and naming where it came from, or a case where the original was not read: an encyclopedia article citing a news story, a newsletter citing a post. An **unverified claim** has no traceable source, or its source could not be read: a statistic on a blog with no study behind it.

**Source grading** is assigning one of these grades to each claim you rely on. Grade and strength are separate. A primary source can be weak, as when a company reports its own benchmark. A secondary source can be careful and accurate. The grade tells you how far you are from the origin, not whether the origin was right.

| Grade | How you recognize it | Typical next step |
|---|---|---|
| Primary | You read the claimant's own words | Check what was measured |
| Secondary | "According to...", with a named source | Try to read the original |
| Unverified | No source, or a link that leads nowhere | Do not repeat it as fact |

The grades belong to the *claim and source pair*. One document can be primary for one claim and secondary for another: a paper is primary for its own results and secondary for the earlier work it cites.

!!! mascot-warning "The number that everyone repeats"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A figure repeated on twenty sites is often one unsourced figure copied twenty times. Follow the links back until you reach someone who counted something, and if the trail ends first, grade it unverified.

## Vendor Claims, Preprints and Peer Review

A **vendor claim** is a statement by the seller of a product about that product. It is primary for what the vendor says and did, and interested about how good it is. Notion's statement that its model router matches stronger models at about 90 percent lower cost is one: the vendor ran the comparison and benefits from the result.

A **preprint** is a research paper made public before formal review, often on arXiv. It may be excellent or flawed, and may change. **Peer review** is evaluation by other researchers before publication. It filters many errors and does not guarantee correctness; reviewers rarely rerun the work. Record which one you have. The main usage study cited in this book is a preprint with seven participants, and the book says both things whenever it leans on it.

## Position Papers, Workshop Reports and Research Agendas

Some research documents argue for a direction and report no new measurements. A **position paper** states and defends a view. A **workshop report** summarizes what was presented and discussed at a meeting of researchers. A **research agenda** sets out open questions and proposes what should be studied.

These are valuable for definitions and for knowing what a field thinks is unsolved. They are not evidence that a practice works or is common. Balog and Kenter's 2019 paper is a position paper that defines the personal knowledge graph. The report on the 2021 PKG workshop describes a field at an early stage. A 2024 survey adds a research roadmap. Citing any of them for "people benefit from PKGs" would misuse them.

## Adoption

**Adoption** is people actually taking up something and continuing to use it. It is what most claims about popularity are reaching for, and it is rarely measured.

**Feature versus adoption** is the distinction between a capability existing and anyone using it. A release note settles the first. Only usage data, surveys or studies bear on the second.

A **user count estimate** is a figure for how many use a product. Ask what is counted: downloads, accounts ever created, monthly active users or paying customers. These can differ many times over. Two examples from this book: an estimate of about one million Obsidian users in 2023, attributed by a magazine article to the company and based on downloads and community sizes; and a figure of 20 million Notion users at a 2021 funding round, which counts accounts and is years old. Neither says how many people keep a knowledge graph.

**Telemetry** is data that software automatically collects about its own use. It can show what people actually do, which surveys cannot, and it raises consent and privacy questions. Telemetry usually stays with the vendor, so what reaches you is the vendor's summary of it. A figure such as "over one million custom agents were built" counts creations, not agents still in use or found useful.

## Evidence Tables

An **evidence table** lists claims with their sources, grades and limits, so that a conclusion can be inspected. One row per claim:

| Claim | Source | Grade | What it shows | What it does not show |
|---|---|---|---|---|
| Obsidian 1.14 added a kanban view | Official changelog, October 5, 2026 | Primary | The feature shipped | That anyone uses it |
| Roam shipped an agent connection in July 2026 | Third-party newsletter | Secondary | A report of an announcement | What Roam itself said |
| About one million Obsidian users in 2023 | Magazine article citing the company | Secondary | An estimate from downloads | Weekly use |
| 84 percent of developers use or plan to use AI tools | Stack Overflow 2025 survey | Primary | Self-report of that group | Anything about note-taking |
| Linking notes improves learning | None found | Unverified | Nothing | Everything |

The last column is the one that changes minds. Writing it forces you to see the gap between what a source says and what you wanted it to say.

#### Diagram: Source Grading Sorter

<iframe src="../../sims/source-grading-sorter/main.html" width="100%" height="656px"></iframe>

[Run Source Grading Sorter Fullscreen](../../sims/source-grading-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Source Grading Sorter</summary>
Type: microsim
**sim-id:** source-grading-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge the grade of nine claim and source pairs as primary, secondary or unverified, getting at least seven correct.

**Prerequisites:** primary source, secondary source, unverified claim, vendor claim, preprint (sections above).

**Evidence of Mastery:** The learner grades nine pairs. Mastery is 7 of 9 on first attempt.

**Misconceptions:** (1) Primary means true. (2) Widely repeated means verified.

**Instructional Rationale:** Judging mixed pairs against the grading criteria is the act the chapter teaches.

**Content:**

| # | Claim and source | Grade | Why (shown as feedback) |
|---|---|---|---|
| 1 | A tool added a kanban view, read in the vendor's changelog | Primary | The claimant's own record |
| 2 | A vendor says its router is as good at lower cost, read in its release note | Primary | Direct, though interested and untested |
| 3 | An encyclopedia says a product reached version 1.0, citing its source | Secondary | A third party with a named source |
| 4 | A newsletter says a company announced a feature in a post you did not read | Secondary | The original was not read |
| 5 | A blog says users save 40 minutes a day, with no study | Unverified | No traceable basis |
| 6 | A preprint reports what seven interviewees did, read directly | Primary | The paper's own findings, small and unreviewed |
| 7 | A press article reports a waitlist figure for a company | Secondary | A third party reporting |
| 8 | A comparison chart of user counts with no method or source | Unverified | Cannot be traced |
| 9 | A company's own blog announces its service will shut down | Primary | The party's own statement |

**Provenance:** Cases 1 to 4, 6, 7 and 9 are modeled on sources in this book; 5 and 8 are illustrative. All are labeled "illustrative".

**Rules:** One attempt each; shuffled.

**Learner Activity:**

1. The learner grades a pair.
2. The sim explains and, for primary items, asks "Does that make it true?" (not scored).
3. A summary shows the score.

**Feedback:** Correct or incorrect with the reason. Score "n of 9".

**Starting State:** The first pair with "How close are you to the origin of this claim?"

**Chapter Anchors:** Three grades; grade and strength are separate.
</details>

!!! mascot-thinking "Absent is not disproved"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When nobody has tested something, the right answer is "we don't know yet," which is uncomfortable and useful. Every such gap is a study waiting for someone, possibly you.

## Key Takeaways

- Evidence supports a specific claim, so write the claim precisely first.
- Primary, secondary and unverified describe distance from the origin, not truth.
- Vendor claims are direct and interested; preprints and reviewed papers differ in scrutiny.
- Position papers, workshop reports and agendas define and propose; they do not measure.
- A feature is not adoption, and a user count is not use.
- Put claims in an evidence table with what each source does *not* show.

!!! mascot-celebration "Certified skeptic"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now grade a source, separate a shipped feature from a used one and fill in the awkward last column. Hoot-hoot, that's a keeper, and it has a citation.

[See Annotated References](./references.md)

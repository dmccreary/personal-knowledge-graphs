---
title: "Study Methods and Retrieval Routes"
description: "Case studies, interviews, surveys, sample size, bias and replication, with the retrieval routes of Obsidian users as the worked example"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:01:43"
version: 1.11
---

# Study Methods and Retrieval Routes

## Summary

This chapter covers case study and interview methods, survey research, sample size, self-selection bias, generalizability and replication. It uses the retrieval routes seen in a study of Obsidian users, such as search, tag lists and in-note links, as the worked example. After it, students can state what a small study can and cannot show.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Case Study | 14 |
| Interview Study | 6 |
| Survey Research | 3 |
| Sample Size | 23 |
| Self-Selection Bias | 9 |
| Generalizability | 8 |
| Qualitative Analysis | 3 |
| Content Analysis | 2 |
| Replication | 3 |
| Study Limitations | 4 |
| Retrieval Route | 5 |
| Retrieval Strategy | 1 |
| Search Field | 1 |
| Tag List | 1 |
| In-Note Link | 1 |
| Evidence Checklist | 1 |
| Self-Reported Data | 2 |
| Controlled Study | 1 |
| Evidence Gap | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 16: Evidence and Source Grading](../16-evidence-source-grading/index.md)

---

!!! mascot-welcome "Seven owls do not make a parliament"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and how many did we ask? A good small study can teach a great deal, provided nobody stretches it over the whole planet. By the end of this chapter you will say what a study can show, what it cannot and how you would test it further.

Chapter 16 graded sources. This chapter looks inside studies: the main designs, the ways their results can mislead and one real study that runs through the whole discussion.

## Case Studies and Interview Studies

A **case study** is a detailed examination of one instance or a small number of instances in their real setting: one team, one organization, one group of users. It is strong on *how* and *why* and weak on *how many*.

An **interview study** collects data by asking people open questions and following up. It can reveal reasons and workarounds that no one thought to put on a questionnaire. It depends on what people remember and are willing to say.

The running example is Ferreira, Segura, Souza and Brasil (2025), *How People Manage Knowledge in their "Second Brains"*, an arXiv preprint. The researchers interviewed seven computer-science researchers at a Brazilian research lab who were known to use Obsidian. Each one-hour interview, in Portuguese, included tasks in which participants showed their own vaults. It is both a case study and an interview study, and the showing matters: watching someone find a note is stronger than hearing how they say they do it.

## Qualitative and Content Analysis

**Qualitative analysis** is making sense of non-numeric data, such as transcripts and observations, by identifying patterns and meanings. **Content analysis** is one systematic way to do it: divide the material into pieces, assign each a *code* from a set of categories and examine what the codes show.

A small illustration with invented quotations:

| Excerpt | Code |
|---|---|
| "I just search for the project name" | Retrieval: search |
| "I click the tag and scan the list" | Retrieval: tag list |
| "I move it to Done; it feels finished" | Organizing: closure |
| "With three vaults I never know where I put it" | Difficulty: multiple vaults |

Codes let you compare across people, and they are choices made by a person. A second coder who codes the same material independently is the usual check. In the Obsidian study one researcher did the coding, with discussion among the authors, which is worth knowing when you weigh the categories.

## Retrieval Routes and Strategies

A **retrieval route** is a particular way of getting from a need to a note. The study observed four:

1. The **search field**: type words and pick from the results.
2. The **tag list**: open the list of all tags, choose one and scan its notes.
3. **Tags inside a note**: select a tag while reading to see other notes that share it.
4. An **in-note link**: follow a link in the body of the current note to another.

The first two start from nothing: you need a word or a category in mind. The last two start from a note you already have open and move sideways. That is the difference between *finding* and *navigating*, and the graph ideas of Chapter 3 apply: an in-note link is one edge of traversal, and a shared tag is a path of length two through the tag.

A **retrieval strategy** is a person's plan for how they will find things, which guides how they write and organize. Someone who expects to search writes distinctive words in titles. Someone who expects to follow links writes them generously. The study's main finding is that how a person plans to retrieve knowledge shapes how they build and maintain the notes. It is a finding about seven people's practices, and it gives you a testable idea about everyone else's.

!!! mascot-tip "Test your own routes"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Pick five notes you wrote over a month ago and find each one, noting which route you used and how long it took. The failures tell you what to change at capture time.

## Sample Size

**Sample size** is the number of people or items studied. A **sample** stands in for a larger **population** you want to know about. Small samples give results that swing widely by chance.

For a survey that estimates a percentage from a *random* sample, a handy approximation for the 95 percent margin of error is:

```text
margin of error (in proportion) is about 1 / square root of n
```

| Sample size n | Approximate margin |
|---|---|
| 25 | plus or minus 20 points |
| 100 | plus or minus 10 points |
| 400 | plus or minus 5 points |
| 2,500 | plus or minus 2 points |

Quadrupling the sample halves the margin. The formula applies to random samples only. It says nothing about bias, and it is not the right tool for seven interviews, whose aim is to *discover* practices and not to estimate how common they are. For discovery, a handful of well-chosen participants can be very informative.

## Survey Research and Self-Reported Data

**Survey research** collects answers to set questions from many people. It can estimate how common something is, if the right people answer. **Self-reported data** are what people say about themselves. Memory is imperfect and people tend to describe the tidy version: "I review my notes weekly" may mean "I intend to." Ask about a specific recent occasion ("When did you last look for a note, and what did you do?"), or combine reports with observation.

## Self-Selection Bias

**Self-selection bias** arises when the people who take part are those who chose to, and their choice is related to what is being measured. A poll in a note-taking forum about whether linking helps will be answered mostly by people who care enough about linking to be in the forum. Those who tried it and quit are elsewhere. A larger sample of the same kind does not fix this; it only makes the biased answer look more precise.

The Obsidian study chose participants *because* they used Obsidian, which is reasonable for studying how users work and tells nothing about who abandons the tool. The "State of Obsidian 2026" survey that the vendor announced would likewise reach its own self-selected respondents.

!!! mascot-warning "A bigger biased sample is still biased"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Ten thousand enthusiasts do not represent people who gave up. Before trusting a percentage, ask who never had the chance, or the wish, to answer.

#### Diagram: Sampling and Self Selection Simulator

<iframe src="../../sims/sampling-self-selection-simulator/main.html" width="100%" height="714px"></iframe>

[Run Sampling and Self Selection Simulator Fullscreen](../../sims/sampling-self-selection-simulator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sampling and Self Selection Simulator</summary>
Type: microsim
**sim-id:** sampling-self-selection-simulator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain why increasing sample size narrows the spread of survey estimates but does not remove self-selection bias, by predicting both effects before sampling.

**Prerequisites:** sample, population, sample size, self-selection bias (sections above).

**Evidence of Mastery:** For two predictions the learner chooses "gets closer to the true value", "stays about as far" or "moves farther". Both must match the table.

**Misconceptions:** Enough responses will cancel any bias.

**Instructional Rationale:** Predicting and then seeing many samples separates random error from bias, which a single result cannot do.

**Content:**

A population of 10,000 tool users, of whom 3,000 say linking helps them (true value 30 percent). In self-selected mode, a person who says it helps is three times as likely to answer as one who does not.

| Prediction | Correct answer | Why (shown as feedback) |
|---|---|---|
| Random sampling: n rises from 25 to 400 | Gets closer to the true value | Chance error shrinks |
| Self-selected sampling: n rises from 25 to 400 | Stays about as far | Estimates cluster tightly around the wrong value, about 56 percent |

The learner can change sample size: min 25, max 400, step 25, default 25 people.

**Provenance:** Synthetic population labeled "synthetic"; random seed 17.

**Rules:** Expected self-selected estimate = (3000 x 3) / (3000 x 3 + 7000 x 1) = 9000 / 16000 = 56.25 percent. Each run draws 100 samples of size n and shows each estimate and their average.

**Learner Activity:**

1. The learner predicts for random sampling, then draws samples at 25 and at 400.
2. The learner predicts for self-selected sampling, then draws.
3. The learner changes n freely and watches spread and average.

**Feedback:** One attempt per prediction, with the reason.

**Starting State:** The population with "If you ask more volunteers, will you get closer to 30 percent?"

**Chapter Anchors:** A larger biased sample looks more precise but stays biased.
</details>

## Generalizability, Replication and Controlled Studies

**Generalizability** is the extent to which a finding applies beyond the people and setting studied. From seven computer-science researchers using one tool, you may reasonably conclude that these retrieval routes *exist* and that some people use folders and tags together. You may not conclude that most users do, or that nurses, students or Notion users would.

**Replication** is repeating a study, ideally with a different group, to see whether the findings hold. The same routes among novelists would widen the claim; different ones would mark its boundary. Either result is worth having.

A **controlled study** compares conditions while holding other things as equal as possible, usually by assigning participants to conditions at random. To learn whether linking improves recall, one would assign people to link or to file notes, then test recall later. This is the design that can support a claim of cause. No such study was found for this edition.

| Design | Can show | Cannot show |
|---|---|---|
| Case or interview study | What practices exist and why | How common they are |
| Survey | How common, if sampling is sound | Why, in depth, or cause |
| Controlled study | Whether one thing causes another, under its conditions | How people behave over years in the wild |

## Study Limitations, Checklists and Gaps

**Study limitations** are the reasons a study's conclusions should be held with care, such as sample, setting, method and who analyzed the data. Good authors state them. The authors of the Obsidian study note that their participants are a specific group using one tool.

An **evidence checklist** turns these concerns into questions to ask of any claim about use:

1. Who made the claim, and did I read their own words?
2. How many people does it describe, and how were they chosen?
3. Does it measure use, or only availability?
4. Is it recent enough for tools that change this fast?
5. Would it survive if the source were wrong about its own numbers?

An **evidence gap** is a question that matters and has no adequate study. Current gaps include how use changes over months and years and how many people stop, whether linking improves recall or writing, how well agent-maintained notes hold up and how employees separate work and personal material. A gap is an invitation: the capstone in [Chapter 20](../20-practice-capstone/index.md) includes a replication.

## Key Takeaways

- Case and interview studies explain practices; surveys estimate frequency; controlled studies test cause.
- Retrieval routes include search, tag lists, in-note tags and in-note links.
- Sample size reduces chance error and does nothing about bias.
- Self-reports and self-selected respondents both tilt results.
- State how far a finding generalizes, and replicate to find out.

!!! mascot-celebration "Peer reviewed by one owl"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now say exactly what seven interviews do and do not show, and design the next study. Researchers who can do that are rarer than you'd think.

[See Annotated References](./references.md)

---
title: "Note-Taking Methods and Linked Notes"
description: "Note types, inboxes and reviews, folders, tags and links, maps of content, and how to choose a note-taking method and note size"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:51:33"
version: 1.11
---

# Note-Taking Methods and Linked Notes

## Summary

This chapter covers the main note-taking methods and the habits around them, from fleeting and permanent notes to inboxes, daily notes, maps of content and spaced repetition. It compares folders, tags and links as ways to organize and find notes. After it, students can choose and justify a note-taking method for a given purpose.

## Concepts Covered

This chapter covers the following 23 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Fleeting Note | 2 |
| Literature Note | 2 |
| Permanent Note | 1 |
| Inbox | 2 |
| Folder | 24 |
| Tag | 18 |
| Link | 105 |
| Zettelkasten | 1 |
| Backlink | 16 |
| Daily Note | 1 |
| Index Note | 3 |
| Map of Content | 1 |
| Template | 6 |
| Progressive Summarization | 1 |
| PARA Method | 1 |
| Spaced Repetition | 1 |
| Weekly Review | 2 |
| Inbox Processing | 1 |
| Folder Versus Tag Versus Link | 4 |
| Naming Convention | 5 |
| Note Granularity | 7 |
| Atomic Note | 4 |
| Evergreen Note | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)

---

!!! mascot-welcome "Pick a method, not a religion"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? People argue about note-taking methods with great passion, which is impressive for a subject that is mostly about where to put things. By the end of this chapter you will be able to choose a method for a purpose and say why.

Chapter 1 showed that capture should be cheap and that retrieval is the test. A note-taking method is a set of answers to the questions that fall between those two: what kinds of notes exist, where they go, how they connect and when you look at them again. No method is correct for everyone, and this book found no controlled study showing that one of them improves learning or productivity. Treat each as a design you can borrow from.

## Three Kinds of Notes

A popular scheme, described by Sönke Ahrens in *How to Take Smart Notes* and derived from the card practice discussed below, separates notes by how finished they are.

A **fleeting note** is a quick, rough reminder, written so that a thought is not lost. "Check whether backlinks survive export" is a fleeting note. It is expected to be processed or thrown away within days.

A **literature note** records what a particular source says, in your own words, with enough of a citation to find the passage again. "Ferreira et al. (2025) interviewed seven Obsidian users and saw four ways of retrieving notes" is a literature note. It captures explicit knowledge that belongs to someone else.

A **permanent note** states one idea of your own, written so it makes sense without the source or the moment that prompted it. "If I cannot guess what I will remember about a note, I should give it a link and not only a folder" is a permanent note. You expect to keep it and build on it.

The sequence matters more than the labels:

| Stage | Example | Fate |
|---|---|---|
| Fleeting | "backlinks + export??" | Process, then delete |
| Literature | What the Obsidian case study reports about retrieval routes, with citation | Keep as a record of the source |
| Permanent | "Plan retrieval when capturing: name the clue I will remember" | Keep, link and revise |

## The Inbox

An **inbox** is the single holding place where new, unprocessed material lands. It can be a folder, a tag or a section of a daily page. The inbox separates two jobs that interfere with each other: capturing, which must be fast, and organizing, which takes judgment. You capture without deciding where anything goes, because you know you will decide later. The catch is the word *later*, which the weekly review below addresses.

## Folders, Tags and Links

There are three basic ways to give notes structure, and most tools offer all three.

A **folder** is a named container that holds notes and other folders. Folders form a tree, so each note sits in exactly one place. That makes a folder easy to understand and easy to browse, and it forces a choice. Does a note about the security review of the billing project belong under *Security* or under *Billing*? Whichever you choose, you must remember the choice. Folders work best for divisions that rarely overlap, such as separating work from home, or active projects from finished ones.

A **tag** is a short label attached to a note, often written with a leading `#`. A note can carry several, so the security review can be both `#security` and `#billing`. Tags avoid the single-location problem, but they drift: `#meeting`, `#meetings` and `#mtg` will quietly split one collection into three. Tags work best for a small, stable set of cross-cutting facets, such as status (`#draft`) or type (`#decision`).

A **link** is a reference written in one note that points to another. Many note tools write it as `[[Note title]]`. Unlike a folder or tag, a link connects two specific notes, and you write it in a sentence that can say *why* they are connected: "We rejected `[[Vendor B]]` because of `[[EU data residency]]`." The words around the link are context that no folder name can carry.

Links are what turn a set of notes into a network. Once notes link to one another, you can move from a thing you remember to a thing you forgot, one step at a time. Each note becomes an entry point to its neighbors. [Chapter 3](../03-graph-foundations/index.md) describes this structure in graph terms.

Here is a worked example of the same note organized three ways. The note records that a nightly report locks a database table.

```text
Folder:  Projects/Billing/Incidents/2026-06-09 report lock.md
Tags:    #incident #database #billing
Links:   "The [[Reporting job]] locks the [[Orders table]], so the
          [[Order API]] times out."
```

A week later you might find it by browsing the folder. A year later, when you have forgotten which project it was, opening the note on the Order API and following what points there is far more likely to work.

!!! mascot-thinking "A link is a sentence, not a shelf"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Folders and tags answer "what group is this in?" A link answers "what does this have to do with that?", which is usually the question you actually have.

## Backlinks

A **backlink** is the reverse view of a link: the list, shown on a note, of all other notes that link to it. You do not write backlinks. The tool computes them from the links you did write.

Backlinks matter because relationships are discovered from both ends. Suppose over two months you write `[[Order API]]` in an incident note, a meeting note and a design proposal. You never edit the Order API note. Yet when you open it, its backlinks list all three, which gives you an automatic history of everything that touched that system. A practical consequence: it is worth creating a link to a note that does not exist yet, because the backlinks will collect there and show you when the topic has become important enough to write about.

## Folder Versus Tag Versus Link

The three mechanisms differ in ways that the table below makes explicit.

| Question | Folder | Tag | Link |
|---|---|---|---|
| How many can one note have? | One location | Many | Many |
| What does it connect? | Note to group | Note to group | Note to note |
| Can it carry an explanation? | No | No | Yes, in the surrounding text |
| Main failure mode | Forced choice, deep trees | Near-duplicate tags | Notes never linked |
| Best retrieval route | Browsing | Filtering a facet | Following from a known note |

They are complements. In the case study of researchers using Obsidian, participants reported using folders and tags together. A reasonable starting design is a few broad folders, a short controlled list of tags and generous links.

#### Diagram: Folder, Tag and Link Retrieval Comparison

<iframe src="../../sims/folder-tag-link-retrieval/main.html" width="100%" height="776px"></iframe>

[Run Folder, Tag and Link Retrieval Comparison Fullscreen](../../sims/folder-tag-link-retrieval/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Folder, Tag and Link Retrieval Comparison</summary>
Type: microsim
**sim-id:** folder-tag-link-retrieval<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare folder, tag and link retrieval by choosing, for each of five search tasks, the route that reaches the target note in the fewest steps.

**Prerequisites:** folder, tag, link, backlink (sections above).

**Evidence of Mastery:** For each task the learner picks a route before any route is traced. A pick is correct when it matches the "Shortest route" column. Mastery is 4 of 5.

**Misconceptions:** (1) Folders are always the fastest way to find a note. (2) Links help only when you remember the target's title.

**Instructional Rationale:** Committing to a route and then watching all three traced makes the learner relate each route's structure to what the searcher remembers.

**Content:**

Eight notes. Each line gives title; folder; tags; links to other notes.

| Note | Folder | Tags | Links to |
|---|---|---|---|
| Report lock incident | Billing | incident, database | Reporting job, Orders table, Order API |
| Reporting job | Billing | database | Orders table |
| Orders table | Billing | database | none |
| Order API | Platform | api | Orders table |
| Vendor B rejected | Procurement | decision | EU data residency |
| EU data residency | Policy | compliance | none |
| Design review June | Platform | meeting | Order API, Read replica proposal |
| Read replica proposal | Platform | proposal, database | Reporting job |

A route step is: opening a folder or tag list counts 1, and opening a note counts 1.

| # | Task shown | Target | Shortest route | Steps by folder / tag / link | Why |
|---|---|---|---|---|---|
| 1 | You are on Order API and want the incident that affected it | Report lock incident | Link | 2 / 2 / 1 | A backlink on Order API leads straight there |
| 2 | You remember only that a decision was made | Vendor B rejected | Tag | 2 / 2 / not reachable | The decision tag lists one note; no starting note is known. Folder also takes 2 only if you guess Procurement |
| 3 | You are on EU data residency and want what depended on it | Vendor B rejected | Link | 2 / 2 / 1 | The backlink records the dependence |
| 4 | You are on Report lock incident and want the proposed fix | Read replica proposal | Link | 2 / 2 / 2 | Via the Reporting job, then its backlinks |
| 5 | You want everything about databases | All four database notes | Tag | not reachable in one folder / 1 / several | The notes span two folders but share one tag |

For tasks 1 to 4, where routes tie on steps, the listed route is correct because it does not require guessing a folder or tag name; the sim says so.

**Provenance:** Synthetic vault written for this sim; labeled "illustrative".

**Rules:** Step counts are as given in the table. One pick per task, made before the trace.

**Learner Activity:**

1. The learner reads the task and picks folder, tag or link.
2. The sim traces all three routes through the notes and shows the step count of each.
3. The learner can select any note to see its folder, tags, links and backlinks.

**Feedback:** Correct: "Yes: " plus the reason. Incorrect: names the shortest route and the reason. One attempt per task. A count "Correct: n of 5" is shown.

**Starting State:** The eight notes with task 1 and the question "Which route would you take?"

**Chapter Anchors:** Folders give one location; tags and links allow many; only links connect note to note.
</details>

## Index Notes, Maps of Content and Daily Notes

As a collection grows, some notes exist to help you reach other notes. An **index note** is a note whose main job is to list entry points, such as one link per project or theme. It is short and works like the index of a book.

A **map of content** (MOC), a term popularized by Nick Milo, is an index note with commentary. It arranges links on one topic into groups and says how they relate: "Start with these two definitions; the incident notes below show the problem; the proposal addresses it." A map of content is where you do visible thinking about a topic, and unlike a folder, one note can appear in several maps.

A **daily note** is a note named for a date, used as that day's scratch space. It solves a small but real problem, which is deciding where to put something right now. Write it in today's note and link it: "Talked with Ana about the `[[Read replica proposal]]`." The backlinks on the proposal will now show the conversation with its date.

## Templates

A **template** is a reusable skeleton that fills a new note with standard headings and fields. A meeting template might contain the date, attendees, decisions and actions. Templates make notes consistent with almost no effort at capture time, and consistency is what makes notes queryable later. Here is a small template for a decision made in a meeting:

```markdown
---
type: meeting
date:
---
## Attendees
## Decisions
## Actions (owner, due date)
## Open questions
```

Keep templates short. Every field you require is a small tax on capture, and a template with twenty fields will be left mostly blank.

## Summarizing, Reviewing and Organizing by Action

Several popular habits add structure *after* capture.

**Progressive summarization**, described by Tiago Forte, adds layers of emphasis each time you revisit a note: first highlight the key passages, then mark the essential phrases within the highlights, then, for the notes that earn it, write a short summary at the top. The work is spent only on notes you actually return to.

The **PARA method**, also from Forte, sorts material into four groups by how actionable it is: *Projects* (outcomes with an end), *Areas* (ongoing responsibilities), *Resources* (topics of interest) and *Archives* (inactive items). It is a folder scheme organized around what you are doing and not what subject a note concerns.

**Spaced repetition** schedules review of an item at growing intervals, such as after one day, three days, a week and a month, to counter forgetting. It is a memory technique and suits facts you must recall without looking them up. A note you only need to find does not require it.

A **weekly review** is a scheduled session, often thirty to sixty minutes, for looking back over recent notes and open tasks. **Inbox processing** is the part of it that empties the inbox. For each item, decide one of the following:

1. Delete it, because it no longer matters.
2. Turn it into a literature or permanent note, and link it.
3. Move it to the project it belongs to.
4. Turn it into a task with a date.

The Obsidian case study reports an inbox folder processed about weekly. That describes a practice seen among seven researchers; it is not proof that weekly is the best interval.

!!! mascot-warning "The inbox that became an archive"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    An inbox grows quietly when processing feels like a big job. Process a few items at a fixed time, and delete without guilt anything you would not search for again.

## Naming Conventions

A **naming convention** is an agreed rule for note titles. Titles matter more than they seem, because in most linked-note tools the title is what you type to make a link and what autocomplete offers you. Good conventions are boring and predictable:

- People: full name, as in `Ana Silva`
- Concepts: singular noun phrase, as in `Read replica`, not `Read replicas`
- Meetings: date first, as in `2026-06-09 Incident review`, so they sort in time order
- Claims: a short sentence, as in `Reports should not run on the primary database`

Writing dates as year-month-day makes alphabetical order match time order. Using the singular prevents two notes for one idea. When a tool supports aliases, alternative names for a note, you can keep one title and still find it by others, as [Chapter 7](../07-links-blocks-properties/index.md) explains.

## Note Granularity and Atomic Notes

**Note granularity** is how much goes into one note. A note can hold a whole book's worth of highlights or a single sentence. Coarse notes are quick to write and keep context together. Fine notes are easier to link precisely: if five ideas share a page, a link to the page cannot say which idea it means.

An **atomic note** holds exactly one idea, stated so that it can be understood and linked on its own. "One concept per card, and link the cards" is the old rule that modern tools inherit. Consider a meeting note containing a vendor decision, a complaint about the build system and a birthday reminder. Split it into three notes, and each can now be linked from where it matters. The meeting note keeps links to all three.

The test for atomicity is the title. If you need "and" to name the note, it probably holds two ideas. Do not push this too far: a recipe split into one note per ingredient is atomic and useless.

#### Diagram: Note Granularity Splitter

<iframe src="../../sims/note-granularity-splitter/main.html" width="100%" height="764px"></iframe>

[Run Note Granularity Splitter Fullscreen](../../sims/note-granularity-splitter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Note Granularity Splitter</summary>
Type: microsim
**sim-id:** note-granularity-splitter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>
**Learning Objective:** The learner will apply the one-idea-per-note rule to group the sentences of a mixed meeting note into atomic notes that match the reference grouping.

**Prerequisites:** note granularity, atomic note (section above).

**Evidence of Mastery:** The learner assigns each of seven sentences to a note. The grouping is correct when sentences share a note exactly when they share a letter in the table. Mastery is a fully correct grouping within two submissions.

**Misconceptions:** (1) One meeting means one note. (2) Atomic means one sentence per note.

**Instructional Rationale:** Splitting a real note forces the learner to decide where one idea ends.

**Content:**

| # | Sentence | Idea |
|---|---|---|
| 1 | We will not use vendor B. | A: vendor decision |
| 2 | Vendor B cannot keep data in the EU. | A: vendor decision |
| 3 | The build takes 40 minutes. | B: slow build |
| 4 | Most of that time is rebuilding unchanged packages. | B: slow build |
| 5 | Caching packages is worth a one-week trial. | B: slow build |
| 6 | Ana's birthday is 3 May. | C: Ana's birthday |
| 7 | Legal confirmed the EU requirement applies to backups too. | A: vendor decision |

**Provenance:** Synthetic meeting note; labeled "illustrative".

**Rules:** The learner may create up to seven groups. Group names do not matter, only which sentences are together.

**Learner Activity:**

1. The learner puts each sentence in a numbered group.
2. The learner submits. The sim marks sentences that are grouped wrongly.
3. The learner revises once, then sees the reference grouping with a suggested title for each note: "Vendor B rejected", "Slow build", "Ana birthday".

**Feedback:** Two submissions. Too few groups: "One of your notes needs 'and' in its title." Too many groups: "These sentences explain each other; keep them together." Correct: "Three notes, one idea each."

**Starting State:** All seven sentences in one note, with the question "How many ideas are here?"

**Chapter Anchors:** An atomic note holds exactly one idea; if the title needs "and", it probably holds two.
</details>

## Zettelkasten and Evergreen Notes

The **Zettelkasten**, German for "slip box", is a method of keeping one idea per card, giving each card an identifier and linking cards to one another. Its best-known user, the sociologist Niklas Luhmann, built a very large card collection and credited it as a partner in his writing. The method combines the ideas above: atomic notes, links, index notes and steady revision.

An **evergreen note**, a term associated with the researcher Andy Matuschak, is a note that is written to be revised and improved over a long time, not filed and forgotten. Evergreen notes are atomic, titled as claims where possible and densely linked. They are the opposite of fleeting notes: the value grows each time you return.

## Choosing a Method

Choose by purpose. The table pairs common goals with a starting design.

| If you mainly need to... | Start with | Add when it hurts |
|---|---|---|
| Keep project material findable | PARA folders and a naming convention | Links between related projects |
| Develop ideas and write | Atomic permanent notes and links | Maps of content |
| Remember what happened | Daily notes with links to people and projects | A meeting template |
| Memorize facts | Spaced repetition | Literature notes for context |

Whatever you choose, run it for a few weeks and watch for the failure that tells you to change: searches that return nothing, an inbox that never empties or notes nothing links to.

!!! mascot-celebration "Method acting"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now explain what folders, tags and links each do for retrieval, split a muddled note into atomic ones and pick a method for a stated purpose. That is real design work.

[See Annotated References](./references.md)

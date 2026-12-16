---
title: "Folder, Tag and Link Retrieval Comparison"
description: "Compare folder, tag and link retrieval by choosing, for five search tasks in an eight-note vault, the route that reaches the target in the fewest steps."
image: sims/folder-tag-link-retrieval/folder-tag-link-retrieval.png
og:image: sims/folder-tag-link-retrieval/folder-tag-link-retrieval.png
twitter:image: sims/folder-tag-link-retrieval/folder-tag-link-retrieval.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Analyze
---

# Folder, Tag and Link Retrieval Comparison

<iframe src="main.html" height="776px" width="100%" scrolling="no"></iframe>

[Run the Folder, Tag and Link Retrieval Comparison MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 2: Note-Taking Methods and Linked Notes](../../chapters/02-note-taking-methods/index.md){ .md-button }

To edit the sketch, paste the contents of `folder-tag-link-retrieval.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/folder-tag-link-retrieval/main.html"
        height="776px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Folders, tags and links are three different routes back to a note, and which one is fastest depends on what you remember when you start looking. This MicroSim gives you a synthetic vault of eight notes and five search tasks.

For each task, pick **Folder**, **Tag** or **Link** before any route is traced. Then the MicroSim traces all three routes and gives the step count of each. Opening a folder or a tag list is one step, and opening a note is one step.

| Route | Needs |
|---|---|
| Folder | You know, or guess, the one folder the note lives in. |
| Tag | You know, or guess, a tag the note carries. A tag can gather notes from many folders. |
| Link | You are already on a related note. Links and backlinks connect note to note. |

When two routes tie on steps, the listed answer is the one that does not require guessing a folder or tag name. Click any note to see its folder, tags, links and backlinks.

### Controls

- **Folder:** Tag and Link buttons
- **Note cards:** click a note to show its folder
- **Next:** moves to the next task.
- **Play again:** starts a new round.

### Good to Know

- Only your first pick on each task in the first round counts toward mastery (4 of 5).
- The starting note is cyan. After you answer, the target turns gold.
- The vault is synthetic and labeled illustrative. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **compare** folder, tag and link retrieval by choosing, for each of five search tasks, the route that reaches the target note in the fewest steps. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Folder, tag, link and backlink, from Chapter 2.

### Activities

1. **Predict (2 min).** Are folders always the fastest way to find a note? Say why or why not.
2. **Choose (8 min).** Work through the five tasks. Before each pick, say what the searcher remembers.
3. **Redesign (5 min).** Add one link or one tag to the vault that would make the slowest task faster.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. You remember only that a note was about security. Which route? *(Tag, if notes are tagged security; there is no starting note for a link.)*
2. You are reading a decision and want the meeting that produced it. Which route? *(Link: a backlink from the decision.)*
3. Why can't one folder hold every database note? *(A note lives in one folder, and these notes belong in two.)*
4. When does a link not help? *(When you have no related note to start from.)*

### Connection to the Chapter

[Chapter 2](../../chapters/02-note-taking-methods/index.md) compares folders, tags and links. Folders give each note one location; tags and links give it many, and only links connect note to note.

## References

1. [Tag (metadata)](https://en.wikipedia.org/wiki/Tag_(metadata)). Wikipedia. Keywords attached to items for later retrieval.
2. [Backlink](https://en.wikipedia.org/wiki/Backlink). Wikipedia. A link seen from the page it points to.
3. [Information retrieval](https://en.wikipedia.org/wiki/Information_retrieval). Wikipedia. Finding the material that satisfies an information need.

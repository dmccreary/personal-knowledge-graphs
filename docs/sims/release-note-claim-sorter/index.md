---
title: "Release Note Claim Sorter"
description: "Sort eight sentences from software announcements into features you can check, claims made by the vendor, and plans that do not exist yet."
image: sims/release-note-claim-sorter/release-note-claim-sorter.png
og:image: sims/release-note-claim-sorter/release-note-claim-sorter.png
twitter:image: sims/release-note-claim-sorter/release-note-claim-sorter.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Analyze
---

# Release Note Claim Sorter

<iframe src="main.html" height="636px" width="100%" scrolling="no"></iframe>

[Run the Release Note Claim Sorter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 8: Obsidian, Roam Research, Notion and Tool Releases](../../chapters/08-obsidian-roam-notion/index.md){ .md-button }

To edit the sketch, paste the contents of `release-note-claim-sorter.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/release-note-claim-sorter/main.html"
        height="636px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A release announcement mixes three kinds of sentence, and a reader who treats them all as facts will overrate a tool. This MicroSim shows eight sentences, one at a time in a shuffled order, and you sort each one.

| Kind | Test |
|---|---|
| Feature | A specific capability in a named release. You can open the product and try it. |
| Claim | The vendor's judgment or benchmark. No measurement or test is shown that you can repeat. |
| Plan | An intention. "Coming soon" and "later" describe something that does not exist yet. |

After each claim, the feedback names the evidence that would test it. That part is not scored; it is practice for the question you should ask of every claim.

### Controls

- **Feature:** Claim and Plan buttons
- **Next:** moves to the next statement.
- **Play again:** starts a new round in a new order. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- Only your first answer to each statement in the first round counts toward mastery (6 of 8).
- Statements 1, 4, 5 and 8 paraphrase items reported in Chapter 8. The others are illustrative wording and are marked on the card.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **differentiate** statements in release announcements as feature, claim or plan, getting at least six of eight correct. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Release note, feature, claim and plan, from the section "Release Notes, Changelogs and Early Access" in Chapter 8.

### Activities

1. **Warm up (2 min).** Read "Sync is now twice as fast" and say what you would need to see before repeating it to a colleague.
2. **Sort (5 min).** Sort all eight statements. For each claim, read the suggested test.
3. **Rewrite (3 min).** Turn one claim into a feature or a measured result by adding what is missing.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. "Version 2.3 adds offline mode." *(Feature. A named version and a capability you can try.)*
2. "Our search is the most accurate on the market." *(Claim. A judgment with no test shown.)*
3. "Team spaces are on the roadmap for next year." *(Plan. It does not exist yet.)*
4. What evidence would test "Startup is now dramatically faster"? *(Startup times before and after, measured on the same machine and vault.)*

### Connection to the Chapter

[Chapter 8](../../chapters/08-obsidian-roam-notion/index.md) compares Obsidian, Roam and Notion using their own release notes. Sorting each sentence before using it keeps a comparison from resting on marketing language.

## References

1. [Release notes](https://en.wikipedia.org/wiki/Release_notes). Wikipedia. What release notes contain and who they are written for.
2. [Changelog](https://en.wikipedia.org/wiki/Changelog). Wikipedia. The running record of changes in each version.
3. [Vaporware](https://en.wikipedia.org/wiki/Vaporware). Wikipedia. Announced products that arrive late or never.

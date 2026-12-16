---
title: "Tool Continuity Plan Checker"
description: "Assess whether four continuity situations can complete a move within a 60-day shutdown notice, and name the plan item that blocks each one."
image: sims/tool-continuity-plan-checker/tool-continuity-plan-checker.png
og:image: sims/tool-continuity-plan-checker/tool-continuity-plan-checker.png
twitter:image: sims/tool-continuity-plan-checker/tool-continuity-plan-checker.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Tool Continuity Plan Checker

<iframe src="main.html" height="734px" width="100%" scrolling="no"></iframe>

[Run the Tool Continuity Plan Checker MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 20: Practice Projects and Capstone Work](../../chapters/20-practice-capstone/index.md){ .md-button }

To edit the sketch, paste the contents of `tool-continuity-plan-checker.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/tool-continuity-plan-checker/main.html"
        height="734px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Note-taking services close, and when they do they give notice. This MicroSim asks whether four situations are ready for a 60-day shutdown notice. Each situation is checked against the continuity plan:

| Plan item | Test |
|---|---|
| Inventory | You know which tools, notes and attachments you hold. |
| Export | The data can be exported in a usable format. |
| Round trip | An export has been imported into another tool and checked. |
| Backup | An independent copy exists, separate from sync. |
| Timeline | Export, repair and move fit inside the notice period. |

A situation is **Safe** only when all of these hold. Otherwise choose **At risk** and the item that blocks the move. A miss gives a hint and a second try; after the second try the answer and reason are shown and the blocking plan item is highlighted.

### Controls

- **Six answer buttons:** Safe or At risk with one of five blocking items.
- **Next:** moves to the next situation after the answer is shown.
- **Play again:** starts a new round. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- A situation counts when you answer it correctly within two tries. Mastery is 4 of 4.
- The situations are synthetic and labeled illustrative.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **assess** whether each of four continuity situations can complete a move within the notice period, and name the step that blocks it. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10-15 minutes

### Prerequisites

- Export, round trip, backup, restore and service shutdown risk, from Chapter 20.

### Activities

1. **Predict (2 min).** Your notes sync to three devices. Are they backed up? Decide before you start.
2. **Judge (6 min).** Work through the four situations, using the plan on the screen.
3. **Apply (5 min).** Run the plan against the tool you use most. Which item would block you today?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Notes in a hosted tool, exported every month, but the export has never been opened anywhere else. *(At risk: round trip.)*
2. Notes in a hosted tool, export tested, and a nightly copy on an external drive. Repair takes 10 days. *(Safe.)*
3. Why is sync not a backup? *(It copies deletions and ends with the service.)*
4. The repair needs 90 working days and the notice is 60 days. Which item fails? *(Timeline.)*

### Connection to the Chapter

[Chapter 20](../../chapters/20-practice-capstone/index.md) closes the book with a continuity plan for your own tools. The plan is what turns a shutdown notice into a scheduled move instead of a data loss.

## References

1. [Backup](https://en.wikipedia.org/wiki/Backup). Wikipedia. Copies kept so data can be restored after loss.
2. [File synchronization](https://en.wikipedia.org/wiki/File_synchronization). Wikipedia. Keeping copies the same, including deletions.
3. [Vendor lock-in](https://en.wikipedia.org/wiki/Vendor_lock-in). Wikipedia. When the cost of leaving a supplier is high.

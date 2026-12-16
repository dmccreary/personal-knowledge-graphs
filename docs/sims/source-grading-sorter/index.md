---
title: "Source Grading Sorter"
description: "Grade nine claim and source pairs as primary, secondary or unverified, and keep the grade separate from whether the claim is true."
image: sims/source-grading-sorter/source-grading-sorter.png
og:image: sims/source-grading-sorter/source-grading-sorter.png
twitter:image: sims/source-grading-sorter/source-grading-sorter.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Source Grading Sorter

<iframe src="main.html" height="656px" width="100%" scrolling="no"></iframe>

[Run the Source Grading Sorter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 16: Evidence and Source Grading](../../chapters/16-evidence-source-grading/index.md){ .md-button }

To edit the sketch, paste the contents of `source-grading-sorter.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/source-grading-sorter/main.html"
        height="656px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Before you use a claim about a tool or a practice, grade where it came from. This MicroSim shows nine claim and source pairs, one at a time in a shuffled order, and you choose a grade for each.

| Grade | Meaning |
|---|---|
| Primary | You read the claimant's own record, statement or findings directly. |
| Secondary | A third party reports the claim, ideally naming where it came from. |
| Unverified | No source you can trace. |

The grade answers "how close am I to the origin?" and not "is it true?". After each primary item, the feedback asks whether being primary makes the claim true. A vendor's own benchmark is primary and still untested.

### Controls

- **Primary:** Secondary and Unverified buttons
- **Next:** moves to the next pair.
- **Play again:** starts a new round in a new order. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- Only your first answer to each pair in the first round counts toward mastery (7 of 9).
- All nine pairs are labeled illustrative. Seven are modeled on sources used in this book; the blog and the chart are invented.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **judge** the grade of nine claim and source pairs as primary, secondary or unverified, getting at least seven correct. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10-15 minutes

### Prerequisites

- Primary source, secondary source, unverified claim, vendor claim and preprint, from Chapter 16.

### Activities

1. **Predict (2 min).** Say how you would grade a claim you saw in a social media post that links to nothing.
2. **Grade (6 min).** Grade all nine pairs and read each reason.
3. **Upgrade (4 min).** For two secondary or unverified items, say what you would read to reach a primary source.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A podcast host says a company raised its prices, and you have not seen the company's page. *(Secondary.)*
2. You read a tool's own pricing page. *(Primary.)*
3. A vendor's own benchmark is primary. Is it strong evidence? *(Not by itself: it is interested and untested.)*
4. A claim repeated in ten blogs, none with a source. *(Unverified. Repetition is not a source.)*

### Connection to the Chapter

[Chapter 16](../../chapters/16-evidence-source-grading/index.md) uses these three grades in every evidence table in the book. A grade goes next to each claim so a reader can see how far it is from its origin.

## References

1. [Primary source](https://en.wikipedia.org/wiki/Primary_source). Wikipedia. Sources created by the people or organizations involved.
2. [Secondary source](https://en.wikipedia.org/wiki/Secondary_source). Wikipedia. Accounts that report or interpret primary sources.
3. [Preprint](https://en.wikipedia.org/wiki/Preprint). Wikipedia. Research shared before peer review.

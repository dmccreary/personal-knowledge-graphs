---
title: "Meeting Summary Verifier"
description: "Critique six statements from a generated meeting summary against the transcript, label each fault, then find what the summary left out."
image: sims/meeting-summary-verifier/meeting-summary-verifier.png
og:image: sims/meeting-summary-verifier/meeting-summary-verifier.png
twitter:image: sims/meeting-summary-verifier/meeting-summary-verifier.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Meeting Summary Verifier

<iframe src="main.html" height="850px" width="100%" scrolling="no"></iframe>

[Run the Meeting Summary Verifier MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 14: AI Meeting Notetakers](../../chapters/14-ai-meeting-notetakers/index.md){ .md-button }

To edit the sketch, paste the contents of `meeting-summary-verifier.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/meeting-summary-verifier/main.html"
        height="850px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

An AI notetaker turns a meeting transcript into a short summary. The summary reads well, but reading well is not the same as being accurate. This MicroSim uses the seven-line synthetic transcript from Chapter 14 and six statements from a generated summary of it.

Each statement is either **Supported** by the transcript or has one of these faults:

| Label | What went wrong |
|---|---|
| Invented item | The summary adds something nobody said, including an added detail such as a date. |
| Wrong attribution | Something was said or accepted, but by a different person. |
| Changed certainty | A question, doubt or open item became a firm decision, or the reverse. |

For each statement, first ask "Where does it say that?" and click the transcript lines that back it. These clicks are not scored; they are how you gather evidence. Then choose a label. After the sixth statement, check for the fourth fault, **missing**: one transcript line holds a fact that no statement covers.

### Controls

- **Transcript lines:** click to mark the lines that support the current statement. During the omission check
- **Supported / Invented item / Wrong attribution / Changed certainty:** label the current statement. One attempt each.
- **Next statement and Find the omission:** move to the next statement
- **Check line:** checks the line you chose as the omission. Two attempts.
- **Reset:** starts again at statement 1.

### Good to Know

- Mastery is 5 of 6 labels plus the omission.
- After each label the real evidence lines are outlined in green, so you can compare them with the lines you marked.
- The transcript and summary are synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **critique** six statements in a generated summary against the transcript, labeling each as supported or by its fault, and find one omission. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Transcript, summary, decision, action item and open question, and the four summary faults, from Chapter 14.

### Activities

1. **Gather evidence (5 min).** For each statement, mark the lines that support it before you label it.
2. **Label (5 min).** Choose the label, then compare your marked lines with the outlined evidence.
3. **Find the gap (3 min).** Read the transcript again, line by line, and find the fact no statement mentions.
4. **Rewrite (2 min).** Rewrite statements 3, 5 and 6 so they are supported, and add one statement for the omission.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why is "by Friday" an invented item rather than a wrong attribution? *(The person is right; the date was never said.)*
2. Why is statement 6 a change of certainty? *(Priya was unsure and Sam left it open, but the summary states it as decided.)*
3. Why can't checking each statement find the omission? *(An omission has no statement to check; you have to read the transcript for what is absent.)*

### Connection to the Chapter

[Chapter 14](../../chapters/14-ai-meeting-notetakers/index.md) introduces the transcript used here and the four faults to look for in a generated summary: missing, invented, wrong attribution and changed certainty.

## References

1. [Automatic summarization](https://en.wikipedia.org/wiki/Automatic_summarization). Wikipedia. How systems produce summaries, and how they are evaluated.
2. [Hallucination (artificial intelligence)](https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)). Wikipedia. Why generated text can state things the source never said.
3. [Minutes](https://en.wikipedia.org/wiki/Minutes). Wikipedia. The traditional written record of a meeting's decisions and actions.

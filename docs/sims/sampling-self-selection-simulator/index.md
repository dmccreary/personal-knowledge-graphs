---
title: "Sampling and Self Selection Simulator"
description: "Predict, then see, why a larger sample narrows the spread of survey estimates but does not remove self-selection bias."
image: sims/sampling-self-selection-simulator/sampling-self-selection-simulator.png
og:image: sims/sampling-self-selection-simulator/sampling-self-selection-simulator.png
twitter:image: sims/sampling-self-selection-simulator/sampling-self-selection-simulator.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Understand
---

# Sampling and Self Selection Simulator

<iframe src="main.html" height="714px" width="100%" scrolling="no"></iframe>

[Run the Sampling and Self Selection Simulator MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 17: Study Methods and Retrieval Routes](../../chapters/17-study-methods-retrieval/index.md){ .md-button }

To edit the sketch, paste the contents of `sampling-self-selection-simulator.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/sampling-self-selection-simulator/main.html"
        height="714px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Surveys about note-taking practice often recruit volunteers, and volunteers are not a random sample. This MicroSim uses a synthetic population of 10,000 tool users. 3,000 of them say linking helps them, so the true value is **30%**.

| Mode | Who answers |
|---|---|
| Random | Each respondent is a random member of the population. |
| Self-selected | A person who says linking helps is three times as likely to answer as one who does not. |

In self-selected mode the expected estimate is (3,000 × 3) ÷ (3,000 × 3 + 7,000 × 1) = 9,000 ÷ 16,000 = **56.25%**.

For each mode, first predict what happens as the sample size *n* rises from 25 to 400. Then draw 100 samples at *n* = 25 and 100 more at *n* = 400. Each draw shows the 100 estimates as dots, their average (black bar) and their spread. A single result cannot separate chance error from bias; a hundred of them can.

### Controls

- **Three prediction buttons:** answer the current question before drawing. One try each.
- **Mode menu:** Random or Self-selected. It is set for you during the two questions and free afterward.
- **n slider:** the sample size
- **Draw 100 samples:** draws 100 samples of size n and shows each estimate. The four most recent draws are shown.
- **Next question and Explore freely:** move to the self-selected question
- **Reset:** clears the draws and the answers and restarts the random sequence (seed 17).

### Good to Know

- Mastery is both predictions right on the first try.
- The population is synthetic. The random seed is 17, so the same sequence of draws gives the same results after Reset.
- Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **explain** why increasing sample size narrows the spread of survey estimates but does not remove self-selection bias, by predicting both effects before sampling. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Sample, population, sample size and self-selection bias, from Chapter 17.

### Activities

1. **Predict (2 min).** If you ask more volunteers, will you get closer to 30 percent? Commit to an answer.
2. **Random (4 min).** Answer the first question, then draw at n = 25 and n = 400. Compare the spreads.
3. **Self-selected (4 min).** Answer the second question and draw again. Where do the dots cluster?
4. **Explore (5 min).** Try other sizes in both modes. What does a large self-selected sample look like to someone who sees only one result?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A survey of 5,000 volunteers finds 70% use daily notes. What can you conclude about all users? *(Little, without knowing who chose to answer.)*
2. What does a larger random sample change? *(The spread of estimates around the true value shrinks.)*
3. What does a larger self-selected sample change? *(The spread shrinks, but around the biased value.)*
4. Why is about 56% the self-selected value here? *(9,000 ÷ 16,000: helped users are three times as likely to answer.)*

### Connection to the Chapter

[Chapter 17](../../chapters/17-study-methods-retrieval/index.md) reviews what studies say about note-taking and retrieval. Many usage figures come from volunteer surveys, so a large sample size is not, by itself, a reason to trust them.

## References

1. [Self-selection bias](https://en.wikipedia.org/wiki/Self-selection_bias). Wikipedia. When participants choose whether to take part.
2. [Sampling error](https://en.wikipedia.org/wiki/Sampling_error). Wikipedia. Chance differences between a sample and its population.
3. [Selection bias](https://en.wikipedia.org/wiki/Selection_bias). Wikipedia. Systematic error from how a sample is chosen.

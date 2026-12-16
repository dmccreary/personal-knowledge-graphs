---
title: "Pilot Return Calculator"
description: "Assess how sensitive a knowledge-management pilot's return on investment is to its assumptions by finding the break-even weekly time saving."
image: sims/pilot-return-calculator/pilot-return-calculator.png
og:image: sims/pilot-return-calculator/pilot-return-calculator.png
twitter:image: sims/pilot-return-calculator/pilot-return-calculator.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Pilot Return Calculator

<iframe src="main.html" height="724px" width="100%" scrolling="no"></iframe>

[Run the Pilot Return Calculator MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 18: Knowledge Management Programs and Change](../../chapters/18-km-programs-change/index.md){ .md-button }

To edit the sketch, paste the contents of `pilot-return-calculator.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/pilot-return-calculator/main.html"
        height="724px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A pilot's business case usually rests on one estimate that nobody has measured yet. This MicroSim computes a pilot's yearly return from five illustrative assumptions:

- **Benefit** = people × (minutes saved per person per week ÷ 60) × working weeks × cost per hour
- **Return on investment** = (benefit − cost) ÷ cost

With the defaults (50 people, 30 minutes a week, 46 weeks, 70 per hour and a cost of 60,000), the benefit is 80,500 and the return is about +34%. That looks like a result. It is really a forecast that depends on the 30-minute guess.

Explore with the sliders, then answer two questions: the smallest whole number of minutes per week at which the return is not negative, with the other values at their defaults, and which assumption the organization should measure first.

### Controls

- **Five sliders:** set the number of people
- **Reset to defaults:** returns every slider to its default value.
- **Minutes box and Check break-even:** enter the break-even minutes. Two tries; then the calculation is shown.
- **Three assumption buttons:** choose what to measure first. One try.

### Good to Know

- Mastery is the correct break-even (23 minutes) within two tries, then the right assumption to measure.
- All values are illustrative. Moving sliders is exploration and is not scored.
- Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **assess** how sensitive a pilot's return on investment is to its assumptions, by finding the smallest weekly time saving at which the return is not negative. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Business value and return on investment, from Chapter 18.

### Activities

1. **Predict (2 min).** If time saved were 20 minutes instead of 30, would the pilot still pay for itself? Guess first.
2. **Find the break-even (5 min).** Use the minutes slider, then enter your answer.
3. **Compare (5 min).** Change people, weeks and cost per hour by the same proportion. Which changes the return most, and which is least known?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. With the defaults and 25 minutes, is the return positive? *(Yes: 67,083 against 60,000, about +12%.)*
2. What is one minute per person per week worth with the defaults? *(About 2,683 a year.)*
3. Why measure time saved before headcount? *(Headcount is known from records; time saved is a guess that decides the result.)*
4. Is a +34% estimate a result? *(No. It is a forecast that depends on unmeasured assumptions.)*

### Connection to the Chapter

[Chapter 18](../../chapters/18-km-programs-change/index.md) shows how to make the case for a knowledge management program. A break-even point turns a single optimistic number into a question the pilot can test: did people save at least 23 minutes a week?

## References

1. [Return on investment](https://en.wikipedia.org/wiki/Return_on_investment). Wikipedia. Gain relative to cost.
2. [Break-even point](https://en.wikipedia.org/wiki/Break-even_point_(economics)). Wikipedia. Where total benefit equals total cost.
3. [Sensitivity analysis](https://en.wikipedia.org/wiki/Sensitivity_analysis). Wikipedia. How a model's output depends on its inputs.

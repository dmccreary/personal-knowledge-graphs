---
title: "Autocomplete Service Evaluator"
description: "Assess four suggestion services against targets for acceptance rate, response time and weekly cost, and recommend a use for each."
image: sims/autocomplete-service-evaluator/autocomplete-service-evaluator.png
og:image: sims/autocomplete-service-evaluator/autocomplete-service-evaluator.png
twitter:image: sims/autocomplete-service-evaluator/autocomplete-service-evaluator.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Autocomplete Service Evaluator

<iframe src="main.html" height="666px" width="100%" scrolling="no"></iframe>

[Run the Autocomplete Service Evaluator MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 10: APIs, NLP Services and Autocomplete](../../chapters/10-apis-nlp-autocomplete/index.md){ .md-button }

To edit the sketch, paste the contents of `autocomplete-service-evaluator.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/autocomplete-service-evaluator/main.html"
        height="666px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A suggestion that appears while you type interrupts you. It earns that interruption only when it is accepted often enough, arrives fast enough, and costs little enough. This MicroSim gives you four services with synthetic figures and three targets from Chapter 10:

| Target | Value |
|---|---|
| Acceptance rate (accepted ÷ shown) | 30% or more |
| Response time, to suggest while typing | 100 ms or less |
| Weekly cost (shown × cost per request) | 2.00 or less |

For each service, choose **Use while typing**, **Use in a nightly batch** or **Do not use**. A service below the acceptance target, or above the cost limit, is not used. One that passes both but is slower than 100 ms goes to a nightly batch.

After the four services, **Change the target** opens a slider for the acceptance target, from 10% to 60%. It shows which recommendations change. That part is exploration and is not scored.

### Controls

- **Three recommendation buttons:** choose a use for the service. The choice is final.
- **Show rate and cost:** checkbox that reveals each service's acceptance rate and weekly cost.
- **Next:** moves to the next service.
- **Change the target:** on the results screen
- **Play again:** starts a new round.

### Good to Know

- Only your first answer to each service in the first round counts toward mastery (3 of 4).
- The figures are synthetic and labeled illustrative. The 30% and 100 ms targets are practitioner heuristics cited in Chapter 10.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **assess** four suggestion services against stated targets for acceptance rate, response time and weekly cost, and recommend a use for each. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Acceptance rate, response time and cost per request, from Chapter 10.

### Activities

1. **Predict (2 min).** The model suggester is accepted most often. Say whether it should suggest while you type.
2. **Recommend (6 min).** Work out each rate and weekly cost, then recommend a use for all four services.
3. **Stress the target (5 min).** On the results screen, move the target to 40% and to 10%. Which recommendations change, and which never do?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A service is accepted 25% of the time, answers in 30 ms and costs 0.10 a week. *(Do not use: acceptance is below 30%.)*
2. A service is accepted 60% of the time, answers in 400 ms and costs 0.50 a week. *(Use in a nightly batch.)*
3. Why does Web lookup stay at Do not use even with a 10% target? *(It also costs 3.00 a week, above the 2.00 limit.)*
4. What does a nightly batch give up? *(Suggestions arrive later, not while you type.)*

### Connection to the Chapter

[Chapter 10](../../chapters/10-apis-nlp-autocomplete/index.md) treats autocomplete as a service with a measurable return. The same three measures apply to any suggestion an agent makes inside a note-taking tool.

## References

1. [Autocomplete](https://en.wikipedia.org/wiki/Autocomplete). Wikipedia. Suggesting completions as a user types.
2. [Response time (technology)](https://en.wikipedia.org/wiki/Response_time_(technology)). Wikipedia. How long a system takes to respond to a request.
3. [Batch processing](https://en.wikipedia.org/wiki/Batch_processing). Wikipedia. Running jobs later, in bulk, instead of interactively.

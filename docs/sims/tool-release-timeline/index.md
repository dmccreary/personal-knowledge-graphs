---
title: "Tool Release Timeline"
description: "Examine dated releases of Obsidian, Notion and Roam to find the early access builds, the secondary sources and the paths opened for agents."
image: sims/tool-release-timeline/tool-release-timeline.png
og:image: sims/tool-release-timeline/tool-release-timeline.png
twitter:image: sims/tool-release-timeline/tool-release-timeline.png
social:
   cards: false
status: built
library: vis-timeline
bloom_level: Analyze
---

# Tool Release Timeline

<iframe src="main.html" height="820px" width="100%" scrolling="no"></iframe>

[Run the Tool Release Timeline MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 8: Obsidian, Roam Research, Notion and Tool Releases](../../chapters/08-obsidian-roam-notion/index.md){ .md-button }

The learning content is in the data at the top of `tool-release-timeline.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/tool-release-timeline/main.html"
        height="820px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A changelog looks like a flat list of things that happened, but its items differ. Some are public releases and some are **early access** builds offered to a few users first. Some come from the vendor's own release notes and some from a **secondary** source written by someone else. And some open a path for software agents to reach your notes.

This timeline shows eight events from July to December 2026, taken from the Obsidian, Notion and Roam tables in Chapter 8. Click an event to reveal its detail: what changed, its release status and its source. Then answer three prompts, in order, by selecting every matching event:

1. Which are early access?
2. Which rest on a secondary source?
3. Which opened a path for agents?

### Controls

- **Events:** click an event to reveal its detail and to add it to (or remove it from) your selection.
- **Check my selection:** compares your selection with the matching set. Two attempts per prompt.
- **Next prompt and See my score:** move on after a prompt is resolved.
- **Reset:** returns to the first prompt.

### Good to Know

- Mastery is 3 of 3 within two attempts each.
- After a prompt is resolved, matched events are green, missed events orange and wrong picks red.
- The timeline does not zoom or scroll, so the page scrolls normally. The MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **examine** dated releases to identify which events are early access, which rest on secondary sources and which gave agents access to notes. (Bloom level: Analyze.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

12 minutes

### Prerequisites

- Release note, early access release and source grade, from Chapter 8.

### Activities

1. **Reveal (4 min).** Click all eight events and read each detail. Note the status and the source.
2. **Select (6 min).** Answer the three prompts. Before checking, say why each selected event matches.
3. **Decide (2 min).** Which of these events would you build a team process on today, and which would you wait on?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why are Obsidian 1.16.0 and 1.16.1 risky to plan around? *(They are early access builds and may change or be withdrawn.)*
2. Why is the Roam event graded secondary? *(It comes from a third-party newsletter, not from Roam's own site.)*
3. Why does Obsidian 1.15 count as a path for agents? *(Its URI and command-line commands let software outside the app add text to notes.)*

### Connection to the Chapter

[Chapter 8](../../chapters/08-obsidian-roam-notion/index.md) describes Obsidian, Roam and Notion, including their recent releases, the early access label and why the Roam items are graded secondary.

## References

1. [Software release life cycle](https://en.wikipedia.org/wiki/Software_release_life_cycle). Wikipedia. Early access, beta and general availability releases.
2. [Secondary source](https://en.wikipedia.org/wiki/Secondary_source). Wikipedia. Reports written by someone other than the original source.
3. [vis-timeline documentation](https://visjs.github.io/vis-timeline/docs/timeline/). vis.js. The library used to draw this timeline.

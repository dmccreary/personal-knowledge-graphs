---
title: "Private to Shared Merge"
description: "Judge the right action for each of five links when a private note is published to a shared team graph."
image: sims/private-to-shared-merge/private-to-shared-merge.png
og:image: sims/private-to-shared-merge/private-to-shared-merge.png
twitter:image: sims/private-to-shared-merge/private-to-shared-merge.png
social:
   cards: false
status: built
library: vis-network
bloom_level: Evaluate
---

# Private to Shared Merge

<iframe src="main.html" height="834px" width="100%" scrolling="no"></iframe>

[Run the Private to Shared Merge MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 19: Enterprise Integration of Personal Knowledge Graphs](../../chapters/19-enterprise-integration/index.md){ .md-button }

The learning content is in the data at the top of `private-to-shared-merge.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/private-to-shared-merge/main.html"
        height="834px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

When a note moves from a personal graph to a shared one, its links come with it. Copying the text alone breaks the links; copying everything drags in private material. Each link needs its own decision.

In this MicroSim, the private note **Fix for report timeouts** links to five notes. For each link you choose one action:

| Action | What happens |
|---|---|
| Link to shared entity | The link points at an entry that already exists in the shared graph. |
| Publish the target too | The linked note is published as well, along with its own links. |
| Replace with a short definition | A neutral sentence or two replaces the link. |
| Remove the link | The link and its title are left out. |

Your own choice is applied to a **shared preview** of the team graph, so you can see what follows from it: green is fine, orange is a duplicate, red is a broken link or a disclosure, and gray is lost meaning. After the fifth link, the **Publish preview** lists what will leave your private graph.

### Controls

- **Action buttons:** choose what happens to the current link. One choice per link.
- **Next link and Publish preview:** move on; after the fifth link the publish preview appears.
- **Show the shared preview / Show the private graph:** switches between your private graph and the shared graph your choices produce.
- **Reset:** starts again with no choices made.
- **Navigation buttons:** pan and zoom the graph. Scrolling the page never zooms it.

### Good to Know

- Mastery is 4 of 5.
- Publishing a target brings its links along, which is why month close shows its six private notes.
- The notes are synthetic. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **judge** the right action for each of five links when a private note is published to a shared graph. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

15 minutes

### Prerequisites

- Canonical entity, the merge problem, and private and shared notes, from Chapter 19.

### Activities

1. **Predict (2 min).** Before you choose anything, answer: what will your team see when you press publish?
2. **Decide (8 min).** Work through the five links. After each choice, read the shared preview before moving on.
3. **Review (5 min).** Read the publish preview. For any warning, which action would have avoided it?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Why link Sam to the directory instead of publishing your note about Sam? *(There are three Sams; the shared identifier says which one, and no duplicate appears.)*
2. Why replace month close with a definition rather than publish it? *(Publishing drags in its six private links.)*
3. The doubts note is removed from the published page. Why is removing the link not enough on its own if the title stays in the text? *(The title alone discloses the opinion.)*

### Connection to the Chapter

[Chapter 19](../../chapters/19-enterprise-integration/index.md) discusses how personal knowledge graphs connect to enterprise graphs, including canonical entities and the merge problem.

## References

1. [Entity resolution](https://en.wikipedia.org/wiki/Record_linkage). Wikipedia. Deciding when two records describe the same real-world thing.
2. [Information privacy](https://en.wikipedia.org/wiki/Information_privacy). Wikipedia. Controlling what personal information is shared, and with whom.
3. [Master data management](https://en.wikipedia.org/wiki/Master_data_management). Wikipedia. Keeping one canonical record for shared entities.

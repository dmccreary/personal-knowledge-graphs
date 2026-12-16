---
title: "Link and Block Structure Explorer"
description: "Predict which notes change what they display after an edit to a source block, for a transclusion, a plain copy and a wiki link."
image: sims/link-block-structure-explorer/link-block-structure-explorer.png
og:image: sims/link-block-structure-explorer/link-block-structure-explorer.png
twitter:image: sims/link-block-structure-explorer/link-block-structure-explorer.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Understand
---

# Link and Block Structure Explorer

<iframe src="main.html" height="716px" width="100%" scrolling="no"></iframe>

[Run the Link and Block Structure Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 7: Links, Blocks, Properties and Canvases](../../chapters/07-links-blocks-properties/index.md){ .md-button }

To edit the sketch, paste the contents of `link-block-structure-explorer.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/link-block-structure-explorer/main.html"
        height="716px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Three notes can show the same sentence and hold very different things. In this MicroSim a source note, *Database rules*, holds block R: "Reports must not run on the primary database."

| Note | What it contains |
|---|---|
| Note A | A transclusion of block R. It displays R's text by reference. |
| Note B | A plain copy of R's sentence, pasted in. |
| Note C | A wiki link to *Database rules*. It displays the note's title as a link. |

For each of four edits to the source, mark every note whose **displayed** text will change, or **None**, and press **Check**. The panel then shows the notes after the edit, with changed notes highlighted. Each edit starts again from the original notes. Tick **Show stored text** at any time to see what each note actually holds.

### Controls

- **Note A:** Note B
- **Check:** compares your marks with the result. One check per edit.
- **Show stored text:** checkbox that switches each note between what it displays and what it stores.
- **Next:** moves to the next edit.
- **Play again:** starts a new round.

### Good to Know

- Only your first check of each edit in the first round counts toward mastery (3 of 4).
- The tool in this MicroSim updates links when a note is renamed, as Obsidian can.
- The notes are illustrative. Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **infer** what each note displays after an edit to a source block, for wiki links, block references, transclusions and copies. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10-15 minutes

### Prerequisites

- Wiki link, block, block reference and transclusion, from Chapter 7.

### Activities

1. **Look inside (2 min).** Before the first edit, tick Show stored text. Which of the three notes actually holds the sentence?
2. **Predict (6 min).** Work through the four edits, predicting before each check.
3. **Choose (4 min).** For a policy that must stay current everywhere it appears, which of the three would you use, and why?

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. The source sentence gets a typo fix. Which notes show the fix? *(Only the transclusion, Note A.)*
2. The source note is deleted. What does the copy show? *(The same sentence: a copy does not depend on the source.)*
3. Does a wiki link show the target's content? *(No, only its title, unless it is embedded.)*
4. Why does renaming change Note C but not Note A's displayed text? *(The link shows the title; A shows the block's text.)*

### Connection to the Chapter

[Chapter 7](../../chapters/07-links-blocks-properties/index.md) separates links, block references and transclusion. The difference decides whether a fix made once appears everywhere, or has to be repeated in every copy.

## References

1. [Transclusion](https://en.wikipedia.org/wiki/Transclusion). Wikipedia. Including content by reference rather than by copy.
2. [Wiki](https://en.wikipedia.org/wiki/Wiki). Wikipedia. Pages connected by wiki links.
3. [Embed files](https://help.obsidian.md/Linking+notes+and+files/Embed+files). Obsidian Help. How Obsidian embeds notes and blocks.

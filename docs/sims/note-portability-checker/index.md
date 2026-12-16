---
title: "Note Portability Checker"
description: "Judge whether each of eight features of a note survives, partly survives or is lost when the note moves to a plain Markdown editor."
image: sims/note-portability-checker/note-portability-checker.png
og:image: sims/note-portability-checker/note-portability-checker.png
twitter:image: sims/note-portability-checker/note-portability-checker.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Evaluate
---

# Note Portability Checker

<iframe src="main.html" height="656px" width="100%" scrolling="no"></iframe>

[Run the Note Portability Checker MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 6: Open Formats and Local-First Storage](../../chapters/06-open-formats-storage/index.md){ .md-button }

To edit the sketch, paste the contents of `note-portability-checker.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/note-portability-checker/main.html"
        height="656px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

A note can open in another editor and still lose part of what it did. This MicroSim moves one note, feature by feature, to a plain Markdown editor. That editor reads UTF-8 text and core Markdown and shows images with relative paths. It knows nothing about wiki links, callouts or queries.

For each of eight features you see what it looked like in the original tool, and you rate it:

| Rating | Meaning |
|---|---|
| Survives | Looks and works the same. |
| Partly | The text is kept, but it no longer behaves as it did. |
| Lost | Nothing useful remains. |

After each answer the MicroSim shows what the new editor displays. The results screen names the features that would need repair.

### Controls

- **Survives:** Partly and Lost buttons
- **Next:** moves to the next feature.
- **Show definitions:** on a narrow screen the rating definitions move behind this button.
- **Play again:** starts a new round. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- Only your first answer to each feature in the first round counts toward mastery (6 of 8).
- The receiving editor is hypothetical and the note is illustrative.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **judge** whether each of eight features of a note survives a move to a plain Markdown editor fully, partly or not at all. (Bloom level: Evaluate.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Plain text, Markdown, extensions, frontmatter, attachments and open formats, from Chapter 6.

### Activities

1. **Predict (2 min).** If the file opens in the new editor, was anything lost? Write your answer down.
2. **Rate (6 min).** Rate the eight features and read what the new editor shows.
3. **Plan the repair (4 min).** For each Partly or Lost feature, say what you would do before or after the move.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A table written in core Markdown syntax. *(Survives in an editor that renders tables; check that it does.)*
2. A block reference to a paragraph in another note. *(Partly at best: an ID remains, but the referenced text is not shown.)*
3. An image stored on a server that has shut down. *(Lost.)*
4. Why is frontmatter rated Partly and not Survives? *(The text is kept, but the editor does not treat it as properties.)*

### Connection to the Chapter

[Chapter 6](../../chapters/06-open-formats-storage/index.md) argues that open formats protect content but not every behavior. Checking features one at a time shows where an export plan needs repair work.

## References

1. [Markdown](https://en.wikipedia.org/wiki/Markdown). Wikipedia. The plain-text format and its many dialects.
2. [CommonMark Spec](https://spec.commonmark.org/). CommonMark. A precise specification of core Markdown.
3. [Open format](https://en.wikipedia.org/wiki/Open_format). Wikipedia. Formats anyone can read and implement.

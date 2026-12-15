# Interoperability Challenges with Markdown

The native format of almost every PKG is Markdown. Markdown is portable, human-readable and editable in any text editor, which is why PKG users trust it to outlive any one tool. But Markdown was not designed to store **typed links** between pages, so every PKG vendor has extended it in a slightly different way.

## What Standard Markdown Gives You

Standard Markdown covers headers, emphasis, lists, images and links. A link to another page is an untyped hyperlink: it says that two pages are related, and nothing about *how*.

```markdown
## Header
**bold** and *italic*
1. A list item
![Label](img/path-to-image.png)
[Label](page.md#section)
```

## What PKG Tools Add

PKG tools extend Markdown with the features that make a graph possible. The exact syntax varies by tool, so check your own tool's documentation:

| Feature | Common form | Notes |
|---------|-------------|-------|
| Concept link | `[[Concept Name]]` | Creates an edge to another note, and the note if it does not exist yet |
| Alias | A list in the page's metadata block | Lets one concept have more than one label |
| Tag | `#tag` | A lightweight, untyped category |
| Metadata | A YAML block at the top of the file | Key-value pairs that describe the page |
| Highlight, embed, block reference | Tool-specific | Rarely portable between tools |

## Adding Typed Links

Since the link syntax says nothing about the relationship, a typed link has to be added by convention. Three conventions are in use today, and none is a standard:

1. **Metadata properties.** Put the relationship in the page's metadata block, where the key is the type and the value is a link.

    ```yaml
    ---
    type: City
    located-in: "[[Minnesota]]"
    ---
    ```

2. **Inline fields.** Write the relationship in the body of the note, for example `located-in:: [[Minnesota]]`, and let a plugin read it.
3. **Typed sections.** Group links under a heading whose title is the relationship, such as `## Located In`.

Metadata properties are the easiest to export, because a YAML block can be parsed without any knowledge of the tool that wrote it.

## A Checklist for Interoperability

When Markdown moves between systems, check each of these. They are where conversions most often lose information:

- external links
- image links and attachment paths
- metadata blocks and tags
- text highlighting
- aliases
- the form of internal links (`[[Name]]` or `[Name](name.md)`)

Converting between two PKG tools is usually a small set of syntax changes, and many short Python programs already exist for common conversions. See [Importing](importing.md) and [Exporting](exporting.md) for the patterns to follow.

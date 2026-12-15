# Importing Markdown into Your PKG

Importing means taking Markdown files from somewhere else (another PKG tool, a wiki export or a folder of project notes) and making them part of your graph. The risk is not that the import fails. The risk is that it *appears* to work while it duplicates concepts, breaks links and drops metadata.

## Import Patterns

### 1. Inventory before you import

List what you are about to bring in: the number of files, the link syntax in use, the metadata fields, and the image and attachment folders. A short script that counts each syntax form tells you which conversions you actually need.

### 2. Convert syntax in a copy

Run conversions on a copy of the files and keep the originals untouched. The conversions to plan for are the ones in the [interoperability checklist](markdown.md#a-checklist-for-interoperability): link forms, image paths, metadata, highlights and aliases.

### 3. Resolve names before you merge

Most PKGs require a unique name for every page. If an imported page has the same name as an existing concept, the tool will either refuse it or offer to merge. Decide ahead of time which of three cases applies to each collision:

| Case | Action |
|------|--------|
| Same concept, same meaning | Merge the notes, and keep the other name as an alias |
| Same name, different meaning | Rename one, for example `Mercury (planet)` and `Mercury (element)` |
| Different names, same concept | Add an alias so that autocomplete finds either one |

### 4. Record where each note came from

Add a metadata field such as `source:` and `imported:` to each imported note. Provenance lets you find every note from one import later, and undo it if something went wrong.

### 5. Validate after the import

Check for links that point nowhere, notes with no links at all, and image paths that no longer resolve. Broken links discourage authors from creating future links and make users reluctant to trust the graph, so fixing them is part of the import and not an afterthought.

## Consistency Challenges

Imports tend to fail in the same few ways:

- **Different link forms in one graph.** Half the notes use `[[Name]]` and half use `[Name](name.md)`, so backlinks and autocomplete see only half the edges.
- **Lost types.** The source system had types, but the PKG stores only links.
- **Duplicate concepts.** The same concept arrives under several spellings. Aliases and a controlled vocabulary reduce this; see [Autocomplete](autocomplete.md).
- **Changed identifiers.** Links that pointed at a file path break when the file is renamed. Prefer stable identifiers; see [Permalinks and PURLs](autocomplete.md#permalinks-and-purls).

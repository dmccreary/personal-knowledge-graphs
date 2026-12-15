# Registry vs. Repository

Two words are often mixed up when organizations talk about shared knowledge: *registry* and *repository*. They describe two different jobs, and a PKG integration usually needs both.

## Definitions

A **repository** stores the items themselves: the notes, documents, files or data records.

A **registry** stores *metadata about* items: their names, definitions, types, owners and where to find them. A registry does not need to hold the items. It tells you that an item exists, what it means, and where it lives.

| | Registry | Repository |
|---|---|---|
| Holds | Metadata: names, definitions, types, locations | The content itself |
| Answers | "What does this term mean, and where is it?" | "What does this note say?" |
| Typical size | Small, curated | Large, constantly changing |
| Who changes it | A few stewards, through a review process | Many authors, freely |
| Example | A company business glossary | A folder of Markdown notes |

The metadata registry model is standardized in ISO/IEC 11179, which also defines how a good definition should be written. The [Glossary](../glossary.md) in this book follows those definition rules.

## Why This Matters for PKGs

Each person's PKG is a small repository of personal notes. An enterprise knowledge graph is usually closer to a registry: a curated set of terms, entities and definitions that everyone agrees on.

This suggests a division of labor:

1. The **PKG repository** stays free-form so that capture is fast.
2. The **enterprise registry** supplies the agreed names, types and definitions that autocomplete offers to the author as they type.
3. Links from a note point to the registry entry by a stable identifier, not by the location of a document that might move.

Keeping the two roles separate lets the organization curate what must be consistent without adding rules to every personal note. See [Autocomplete](../integration/autocomplete.md) for how a registry feeds the editor, and [Formal Taxonomies and Ontologies](../integration/formal-ontologies.md) for how a registry grows more formal over time.

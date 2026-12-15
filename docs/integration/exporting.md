# Exporting Markdown from Your PKG

Each PKG tool exports differently. Some write plain Markdown files to a folder, some produce a single archive, and some export a database. Whatever the tool offers, plan the export so that someone else (or a different tool) can use the result without help.

## Why Export?

There are four common reasons to export from your PKG:

1. **Publish** a subgraph as a microsite or blog.
2. **Share** part of your notes with a team that does not use your tool.
3. **Migrate** to another tool without losing years of notes.
4. **Integrate** your notes with enterprise systems such as a graph database or search index.

## Export Patterns

### 1. Export a subgraph, not everything

Select the notes you want by tag, folder or distance from a starting concept. Exporting the whole graph for a small purpose risks publishing notes that were never meant to leave your machine. Check the selection for private notes before it goes anywhere.

### 2. Normalize on the way out

Convert tool-specific syntax into the most portable form: standard Markdown links in place of `[[wiki links]]`, standard image paths, and a YAML metadata block that includes each note's aliases and typed links. The [interoperability checklist](markdown.md#a-checklist-for-interoperability) lists what to check.

### 3. Keep the graph, not only the pages

A folder of Markdown files holds the nodes, but the edges are buried inside the text. When another system needs the structure, export the edges explicitly as well, as a two-column list of `source,target` pairs. See [Flat Files](flat-files.md).

### 4. Generate diagrams from the links

Tools often cannot lay out a large subgraph well. One workaround is a short script that reads the exported Markdown and writes a Mermaid diagram, which a microsite can then render with automatic layout.

### 5. Test a round trip

Export, import into a clean test graph, and compare the node and edge counts. A round trip that loses edges shows you a conversion problem before it affects real data.

## How Exports May Evolve

Today most exports are one-way copies. As PKG tools add APIs, we should expect operations that act on the live graph instead, such as "publish this subgraph to the corporate ontology server for review." That kind of operation needs the access control described in the Chapter 14 material on [controlling access to IPKGs](../references.md).

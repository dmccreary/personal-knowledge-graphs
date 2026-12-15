# Book Outline

This is the planned structure of the book. Pages that already exist are linked; the rest are still being written.

## Part 1: Introduction

1. Why this book - the vision of an intelligent assistant
2. The popularity of PKGs - why the "second brain" is useful, personal knowledge management ([What is a PKG?](what-is-a-pkg.md))
3. The popularity of EKGs - central repositories of knowledge, the value of connected information
4. The business value of connected information
5. Business value of PKG-EKG integration
6. Autocomplete, APIs and Data Formats ([Autocomplete](../integration/autocomplete.md))
7. The role of the Chief Knowledge Officer - integration without restricting creativity

## Part 2: Key Concepts

1. The Knowledge Triangle: Data, Information and Knowledge
2. Note-taking and the power of Autocomplete - enabling the intelligent assistant
3. SKOS
    1. Preferred labels
    2. Alternate labels
    3. Definitions
    4. Descriptions
    5. Rules
    6. Relationships
    7. Typed relationships
4. Adding structure rules to a subgraph
5. [Registry vs. Repository](../concepts/registry-vs-repository.md)
6. Canonical Schemas

## Part 3: Case Studies

1. Students
2. Researchers
3. Writers

### Personal Note Taking

1. The evolution of notes and note relationships

## Part 4: Integration

### Introduction to Integration

Personal Knowledge Graphs can work fine on their own. But to gain real value for an organization we ask the question "How do PKGs integrate with other systems within a large enterprise?" See [Integrating PKGs into the Enterprise](../integration/index.md).

### The Integration Patterns Approach

This part of the book focuses not on the integration features of one specific PKG tool, but introduces a general pattern language for approaching integration. For an excellent reference on integration patterns we suggest the [Enterprise Integration Patterns Book and Website](https://www.enterpriseintegrationpatterns.com/).

### Integration Topics

1. [Interoperability Challenges with Markdown](../integration/markdown.md) - the native format of most PKGs is Markdown, but Markdown was not designed to store typed links between pages. This section describes the additions needed to support typed links.
2. [Importing Markdown into your PKG](../integration/importing.md) - how to take external Markdown files and import them into your PKG, and the patterns that keep imports consistent.
3. [Exporting Markdown from your PKG](../integration/exporting.md) - each PKG system exports differently; the key export patterns and how they might evolve.
4. [Integrating Flat Files - CSV and Spreadsheets](../integration/flat-files.md) - the simplest form of structured data integration. Flat files are familiar and ubiquitous in large organizations, which makes them a great way to get started, but they also have drawbacks.
5. [Working with RDF](../integration/rdf.md) - RDF is a standard way of representing graph-structured knowledge that can be shared; how to import and export it.
6. [Working with Labeled Property Graphs](../integration/lpg.md) - LPGs are a key method large organizations use to store connected information.
7. [Working with Formal Taxonomies and Ontologies](../integration/formal-ontologies.md) - many organizations start with simple flat business vocabularies.
8. Working with SKOS - SKOS is a universal way to represent glossaries, business vocabularies, taxonomies and ontologies; how SKOS data can be represented in PKGs.
9. [Integrating NLP Tools](../integration/nlp.md) - large language model tools such as BERT and GPT have revolutionized concept editing; ways NLP tools can be integrated into PKGs.
10. Integrating with Employee Data - your knowledge graph should let you quickly reference people in your organization and peer group, just like when you type "to:" or "cc:" in your email.

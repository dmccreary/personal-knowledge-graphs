---
title: 'Personal Knowledge Graphs'
description: 'An intelligent textbook on personal knowledge graphs: how modern note-taking tools store what we know as a graph, and how to integrate those graphs securely with enterprise knowledge graphs.'
image: img/cover.png
---

# Personal Knowledge Graphs

<!-- Once docs/img/cover.png is the real cover and shows the book title, hide
     this duplicate h1 and start the image's alt text with the title. See the
     "Landing Page Title Rule" in book-installer/references/home-page-template.md. -->

<figure markdown>
  ![Personal Knowledge Graphs cover](./img/cover.png){ width="100%" }
</figure>

A personal knowledge graph (PKG) stores your notes as connected concepts instead of a linear list of documents. Personal knowledge graphs can work fine on their own, but they gain real value for an organization when they connect to the other systems in a large enterprise. This book covers both sides: how PKGs work, and how to integrate them without restricting the creativity that makes them useful.

## Getting Started

Use the navigation sidebar on the left to explore the book, or start with one of these pages:

- [About This Book](intro/about.md) - who the book is for and how to read it
- [What is a PKG?](intro/what-is-a-pkg.md) - the history, the appeal, and the open problems
- [Book Outline](intro/outline.md) - the full plan for all four parts of the book

## Front Matter

- **[Course Description](course-description.md)** - the seed document used to generate the learning graph
- **[About This Book](intro/about.md)** - audience, prerequisites, and how to read the book

## Key Concepts

[Key Concepts](concepts/registry-vs-repository.md) covers the ideas the integration chapters build on, starting with the difference between a metadata registry and a repository.

## Integration

The [Integration](integration/index.md) section is the heart of the book. It introduces an integration patterns approach and then works through each data format a PKG has to exchange with the rest of the enterprise:
[Markdown](integration/markdown.md), [flat files](integration/flat-files.md), [RDF](integration/rdf.md), [labeled property graphs](integration/lpg.md), [formal ontologies](integration/formal-ontologies.md), [NLP tools](integration/nlp.md) and [autocomplete](integration/autocomplete.md).

## Chapters

The main body of the book will live under [Chapters](chapters/index.md). Each chapter has its own folder with a two-digit prefix (for example `01-introduction`).

## Learning Graph

The [Learning Graph](learning-graph/index.md) shows how concepts depend on each other. Concepts are introduced in dependency order so prerequisites are always covered before they are used.

## MicroSims

Interactive simulations live under [MicroSims](sims/index.md). Each MicroSim focuses on one concept and can be embedded as an iframe inside chapter content.

## Reference

- [Glossary](glossary.md)
- [References](references.md) - including Dan McCreary's earlier writing on PKGs

---
title: "About This Book"
description: "About Personal Knowledge Graphs: how the book began, who it is for, how to use it, and the people behind it."
---

# About This Book

!!! mascot-welcome "Welcome!"
    ![Zettel waving welcome](./img/mascot/welcome.png){ class="mascot-admonition-img" }
    Hoot-hoot, I'm Zettel, and I will be your guide through a book about notes that link to other notes. We start with paper index cards and end with AI agents reading your notes and company graphs asking politely to borrow them. Along the way you will learn why the links matter more than the notes. Whooo's linked to whom? Let's find out.

Personal Knowledge Graphs (PKGs) are a relatively new technology that crosses many disparate disciplines. PKGs have evolved from paper note-cards with written links to related note-cards to advanced intelligent autocomplete systems that connect your notes to the knowledge of your whole organization. Because PKGs sit between note-taking, knowledge management, graph databases and natural language processing, no single background prepares a reader for all of them. This book introduces each idea as it is needed.

## How This Book Began

This book started with a conversation, not a plan.

In 2022, Arun Batchu, then at Gartner, encouraged Dan McCreary to investigate the growing field of personal knowledge graphs. The two shared an interest in knowledge representation and in note-taking, and tools such as Roam Research and Obsidian were turning everyday notes into graphs. Arun's encouragement led Dan to ask what happens when those personal graphs meet the knowledge graph of the organization the note-taker works for.

That question became a [four-part blog series](./references.md#blog-series) published on Medium in 2022. The feedback was strong. The first post, *Personal Knowledge Graphs*, published in *Towards Data Science*, drew over 1,000 claps along with comments and questions from readers working on the same problems. That response is what inspired this book.

The series was revised and published as Chapter 14 of *Personal Knowledge Graphs (PKGs): Methodology, Tools and Applications* from The Institution of Engineering and Technology. That chapter is reproduced in this book as [Appendix: Chapter 14](./appendices/chapter-14/index.md). This intelligent textbook is the next step: it takes the ideas from the blogs and the chapter, brings them up to date with the tools and AI agents that have appeared since 2022, and adds a learning graph, interactive simulations and a mascot to make the material easier to learn.

## Audience

This book is written for four kinds of reader:

1. **Individual notetakers** - students, researchers and writers who want to understand what their PKG tool is doing and how to get more from it.
2. **Solution architects** - people asked to understand the trade-offs between many isolated PKG silos and a more integrated company knowledge graph.
3. **Knowledge managers** - including the Chief Knowledge Officer, who has to leverage the PKGs of employees without restricting the creativity that makes personal note-taking work.
4. **Developers** - people who build the import, export, autocomplete and access-control services around PKG tools.

No graph database experience is assumed. Readers should be comfortable with basic Markdown and with the idea of linking one document to another.

## What Makes This Book Different

This is an intelligent textbook. It is built on a **learning graph of 370 concepts** sorted into 14 categories, and the chapters introduce each concept only after the concepts it depends on. The book includes:

- **20 chapters**, from the history of note-taking through graph foundations, PKG tools, open formats, security, LLM agents, AI meeting notetakers, evidence grading and enterprise integration
- **Interactive MicroSims** - browser-based simulations you can manipulate to see how linked notes, graph queries and integration pipelines behave
- **A [Glossary](./glossary.md)** of the book's key terms
- **A [Learning Graph](./learning-graph/index.md)** that shows how the concepts depend on each other
- **[References](./references.md)** that say what each source is and how much weight it can bear
- **Zettel the Owl**, a mascot who points out key ideas, tips and common mistakes

The whole book is open source and free, with no paywalls or access codes.

## How to Use This Book

- Start with [What is a PKG?](./intro/what-is-a-pkg.md) if the term is new to you.
- Read the [chapters](./chapters/index.md) in order for a complete course. Each chapter lists the earlier chapters it builds on.
- Read [Integrating PKGs into the Enterprise](./integration/index.md) if your interest is architecture. The pages in that section can be read in any order, depending on which data format you need to integrate.
- Use the search bar (top right) to jump to a specific term, and the [Glossary](./glossary.md) when a term is unfamiliar.
- The full plan for the book is in the [Book Outline](./intro/outline.md).

## About the Author

![Dan McCreary](./img/dan-headshot-small.png){ width="150px" align="right" }

Dan McCreary is a semi-retired AI researcher, solution architect and educator who has spent more than three decades helping Fortune 100 organizations reason over massive datasets. At Optum he founded the Generative AI Center of Excellence and led the team that built one of the world's largest healthcare knowledge graphs, spanning over 25 billion vertices, to unify member, provider and patient insights. His background in knowledge representation and systems thinking underpins the learning graphs and intelligent textbook workflows used throughout this book.

He is the co-author of *Making Sense of NoSQL* (Manning Publications), the founding chair of the NoSQL Now! conference, and a frequent keynote speaker on semantic search, ontology strategy and AI hardware. Beyond industry, Dan has mentored students as a STEM volunteer since 2014 and now applies the same rigor to building open educational resources. You can visit the [Intelligent Textbooks Case Studies](https://dmccreary.github.io/intelligent-textbooks/case-studies/) to see over 125 textbooks that Dan has created or co-created with other authors.

**Selected Credentials**

- B.A. in Physics and Computer Science from Carleton College
- M.S.E.E. from the University of Minnesota
- MBA coursework at the University of St. Thomas
- Patent holder in semantic search and ontology management techniques
- Advocate for large-scale Enterprise Knowledge Graph adoption across healthcare and education
- Long-time promoter of accessible, low-cost AI-powered learning experiences

## Acknowledgements

This book owes its existence to [Arun Batchu](https://www.linkedin.com/in/arunbatchu/).

When Arun was at Gartner, we shared an interest in knowledge representation and in note-taking: how people capture what they know, and how everyday notes could become something more than a pile of documents. Arun encouraged me to investigate the growing field of personal knowledge graphs and to write down what I found.

Without that encouragement, the original blog series would never have been written. Without the blog series, there would have been no chapter in the IET book, no reader feedback to build on, and no textbook. Every chapter here traces back to that encouragement. Thank you, Arun.

I also want to thank the many readers of the original Medium posts. Your claps, comments, corrections and questions showed me that this topic mattered to a far wider audience than I had imagined, and your questions shaped many of the chapters in this book.

## How to Cite This Book

If you reference this textbook in academic work, curriculum proposals, lesson plans or other publications, please use one of the following citation formats.

**APA (7th edition)**

McCreary, D. (2026). *Personal Knowledge Graphs*. https://dmccreary.github.io/personal-knowledge-graphs/

**Chicago (17th edition)**

McCreary, Dan. 2026. *Personal Knowledge Graphs*. https://dmccreary.github.io/personal-knowledge-graphs/.

**MLA (9th edition)**

McCreary, Dan. *Personal Knowledge Graphs*. 2026, dmccreary.github.io/personal-knowledge-graphs/.

**BibTeX**

```bibtex
@book{mccreary2026pkg,
  title     = {Personal Knowledge Graphs},
  author    = {McCreary, Dan},
  year      = {2026},
  url       = {https://dmccreary.github.io/personal-knowledge-graphs/},
  note      = {Interactive intelligent textbook}
}
```

To cite a specific chapter, append the chapter number and title. For example:

McCreary, D. (2026). Chapter 1: Foundations of Personal Knowledge Management. In *Personal Knowledge Graphs*. https://dmccreary.github.io/personal-knowledge-graphs/chapters/01-foundations-of-pkm/

## License

This work is released under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License (CC BY-NC-SA 4.0)](./license.md). You are free to share and adapt the material for non-commercial purposes as long as you give appropriate credit and share your adaptations under the same license.

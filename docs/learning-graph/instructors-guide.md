---
title: "Instructor's Guide"
description: "How to teach a course or workshop with the Personal Knowledge Graphs intelligent textbook: course pacing, MicroSims, quizzes, assessment, projects, licensing and customization."
---

# Instructor's Guide

This guide is for people who teach with *Personal Knowledge Graphs*: college instructors, workshop leaders and knowledge managers who run staff training. It assumes no knowledge of how the book is built.

## The Book at a Glance

The book explains how note-taking tools store what a person knows as a graph, how to judge evidence about that practice, and how to connect personal graphs to an enterprise knowledge graph.

- **Audience:** upper-level undergraduate and graduate students, and working professionals
- **Prerequisites:** comfort reading and writing Markdown and a general idea of what a database is. No graph database or machine learning experience is assumed.
- **Size:** 20 chapters covering 361 concepts, 26 chapter MicroSims, 200 quiz questions, a 369-term glossary and an 83-question FAQ
- **Currency:** tool coverage reflects December 2026. Check release notes before teaching Chapters 8, 12, 13 and 14, which change fastest.

The full learning outcomes are in the [Course Description](../course-description.md).

!!! note "What has and has not been reviewed"
    The content was generated with AI tools. The quiz questions have not yet had a human review, and the MicroSims are marked *Built*, which means they are waiting for the author to test and approve them. Try each quiz and MicroSim yourself before you use it in class.

### Intelligent Textbook Level

An **intelligent textbook** is a digital textbook with interactive parts and an explicit map of how its concepts depend on each other. This one is **Level 2 (interactive)**: it has MicroSims, self-check quizzes and search. It does not adapt to individual students, grade their work or record their answers.

## Planning Your Course

Teach the chapters in order. Every concept appears after the concepts it depends on.

| Chapters | Topic Area |
|----------|------------|
| 1–5 | Note-taking and graph foundations, including Cypher and GQL queries |
| 6–11 | Open formats, note structure, tools, import and export, APIs, security and ownership |
| 12–15 | Language models and agents, meeting notetakers, decision records |
| 16–20 | Evidence and study methods, knowledge management programs, enterprise integration, projects |

### A Suggested 15-Week Schedule

This schedule is a starting point, not a tested plan. Chapters 1 to 5 are among the longest and carry the foundations, so they get the most time.

| Week | Chapters | Hands-on Focus |
|------|----------|----------------|
| 1 | 1 | Start a small note vault |
| 2 | 2 | Apply one note-taking method |
| 3 | 3 | Draw the vault as a graph |
| 4 | 4 | Add types to links |
| 5 | 5 | Write Cypher and GQL queries |
| 6 | 6, 7 | Add properties to notes |
| 7 | 8 | Compare tools and read a release note |
| 8 | 9, 10 | Import, export and check links |
| 9 | 11 | Set sharing and access rules |
| 10 | 12, 13 | Connect an assistant to a test vault |
| 11 | 14 | Check a meeting summary against its transcript |
| 12 | 15 | Write linked decision records |
| 13 | 16, 17 | Grade sources and design a small study |
| 14 | 18, 19 | Draft an integration plan |
| 15 | 20 | Present capstone projects |

### A Short Workshop

For a one-day workshop for working professionals, try Chapters 1, 2, 3, 11 and 15: capture and retrieval, linking, graph basics, privacy and decision records.

!!! warning "Use practice data in class"
    Ask students to build vaults from invented or public material. Do not have them send real workplace notes, meeting recordings or personal data to an AI service. Get consent from everyone before recording a meeting. Chapters 11 and 14 explain why.

## Using the Chapters

Each chapter has these parts:

1. A summary of what students will be able to do
2. A table of concepts, each with its **Concept Impact Score** (a higher score means more of the book builds on that concept)
3. Links to prerequisite chapters
4. The main text, with embedded MicroSims
5. Key takeaways
6. A separate quiz page and a page of annotated references

When class time is short, spend it on the concepts with the highest scores.

**Zettel the Owl** is the book's learning mascot. Zettel's colored boxes mark key ideas, tips, common mistakes and difficult passages. The warning and key-idea boxes make good discussion prompts.

A workable routine for each chapter:

- **Before class:** assign the chapter as reading.
- **During class:** run the MicroSim on a projector. Ask students to commit to a prediction before you reveal the result.
- **After class:** assign the quiz and one hands-on task.

## Using the MicroSims

A **MicroSim** is a small interactive simulation that runs in a web browser with nothing to install. Each MicroSim page has a lesson plan and a link to run it full screen. Many score a student's first attempt, so let students answer individually before discussing. MicroSims do not report scores to you; ask students to write down or screenshot their results if you want evidence of completion.

| Chapter | MicroSims |
|---------|-----------|
| 1 | [Data, Information or Knowledge Sorter](../sims/data-information-knowledge-sorter/index.md), [Note Anatomy Infographic](../sims/note-anatomy-infographic/index.md), [Capture to Retrieval Flow](../sims/capture-to-retrieval-flow/index.md) |
| 2 | [Folder, Tag and Link Retrieval Comparison](../sims/folder-tag-link-retrieval/index.md), [Note Granularity Splitter](../sims/note-granularity-splitter/index.md) |
| 3 | [Linked Notes Graph Explorer](../sims/linked-notes-graph-explorer/index.md), [Entity and Relationship Extractor](../sims/entity-relationship-extractor/index.md) |
| 4 | [Typed versus Untyped Links](../sims/typed-versus-untyped-links/index.md) |
| 5 | [Graph Pattern Matcher](../sims/graph-pattern-matcher/index.md), [Edge Property Versus Reification](../sims/edge-property-versus-reification/index.md) |
| 6 | [Note Portability Checker](../sims/note-portability-checker/index.md) |
| 7 | [Link and Block Structure Explorer](../sims/link-block-structure-explorer/index.md) |
| 8 | [Tool Release Timeline](../sims/tool-release-timeline/index.md), [Release Note Claim Sorter](../sims/release-note-claim-sorter/index.md) |
| 9 | [Markdown to Property Graph](../sims/markdown-to-property-graph/index.md) |
| 10 | [Autocomplete Service Evaluator](../sims/autocomplete-service-evaluator/index.md) |
| 11 | [Role Based Access Explorer](../sims/role-based-access-explorer/index.md) |
| 12 | [Retrieval Augmented Generation Over Notes](../sims/rag-over-notes/index.md) |
| 13 | [LLM Wiki Operations](../sims/llm-wiki-operations/index.md) |
| 14 | [Meeting Summary Verifier](../sims/meeting-summary-verifier/index.md) |
| 15 | [Decision History Explorer](../sims/decision-history-explorer/index.md) |
| 16 | [Source Grading Sorter](../sims/source-grading-sorter/index.md) |
| 17 | [Sampling and Self Selection Simulator](../sims/sampling-self-selection-simulator/index.md) |
| 18 | [Pilot Return Calculator](../sims/pilot-return-calculator/index.md) |
| 19 | [Private to Shared Merge](../sims/private-to-shared-merge/index.md) |
| 20 | [Tool Continuity Plan Checker](../sims/tool-continuity-plan-checker/index.md) |

The [MicroSims list](../sims/index.md) shows them all.

### Adding a MicroSim to Your Own Page

You can place a MicroSim in a learning management system or other web page with an **iframe**, which is a line of HTML that shows one web page inside another:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/graph-pattern-matcher/main.html"
        height="816px" width="100%" scrolling="no"></iframe>
```

Change the MicroSim name in the address, and adjust the height to fit. Some systems block iframes; if yours does, post a link instead.

## Quizzes and Assessment

Each chapter has 10 multiple-choice questions. Each answer is hidden until the student opens it, and comes with an explanation and a link back to the section.

!!! warning "Do not use the quizzes as graded exams"
    The answers are on the public website. Use the quizzes for self-checks, exit tickets and pair discussion, and write your own questions for grades.

The questions lean toward the lower levels of **Bloom's Taxonomy**, a scale of thinking skills from recalling facts to creating new work.

| Level | Share of Questions |
|-------|--------------------|
| Remember | 26% |
| Understand | 30.5% |
| Apply | 27% |
| Analyze | 14.5% |
| Evaluate | 1% |
| Create | 1% |

The quizzes test 200 of the 361 concepts. Assess evaluation and design skills with written work and projects instead.

### Projects and Capstone

[Chapter 20](../chapters/20-practice-capstone/index.md) describes eight practice projects and a capstone: a typed-link convention, a starter vault, a note quality review, study protocols, a source-graded evidence table, an integration plan, a prototype and a tool continuity plan.

A simple rubric for any of them:

| Criterion | What to Look For |
|-----------|------------------|
| Correctness | Terms, graph patterns and queries are right |
| Evidence | Claims are supported and sources are graded as primary, secondary or unverified |
| Usability | Another person could follow the convention, template or plan |
| Privacy and ownership | The work states who may read, change and keep the notes |

## Reference Materials

- **[Glossary](../glossary.md):** preview a chapter's vocabulary before students read it.
- **[FAQ](../faq.md):** use a question to open a discussion, or as a study guide.
- **References:** each chapter's annotated reference page suggests further reading. Open the links before you assign them, since web pages move.
- **Appendices:** see [Trends Since 2022](../trends/index.md), [Evidence About Practice](../evidence/index.md) and the [Tools Overview](../tools/index.md).

## The Learning Graph

A **learning graph** shows which concepts must be understood before others. Open the [Learning Graph Viewer](../sims/graph-viewer/index.md) to explore it.

- **Plan:** check a topic's prerequisites before you teach it out of order.
- **Help:** when a student is stuck, trace back to the prerequisite they are missing.
- **Compare:** match the concept list against your syllabus to find gaps.

## License

The book is licensed under [CC BY-NC-SA 4.0](../license.md), a Creative Commons license. In plain English:

- **You may** copy, share, print, translate and adapt the material for noncommercial use.
- **You must** credit Dan McCreary, link to the license, say what you changed, and release your adapted version under the same license.
- **You may not** use the material for commercial purposes without permission.

This summary is not the license itself. If you plan to use the book in paid training, ask the author about commercial rights through the [Contact](../contact.md) page.

## Making Your Own Version

A **repository** is a project's folder of files and their history. A **fork** is your own copy of it on GitHub, a site for sharing projects.

1. Create a GitHub account and fork the [book's repository](https://github.com/dmccreary/personal-knowledge-graphs).
2. Edit the text in the `docs` folder. The files use **Markdown**, a plain-text formatting language.
3. In `mkdocs.yml`, the configuration file, change the title, author, `site_url`, `repo_url` and colors.
4. To preview on your computer, install Python, then run these commands in your copy's folder:

```bash
pip install zensical
```

```bash
zensical serve
```

5. To publish, open your fork's **Settings**, then **Pages**, and set the source to **GitHub Actions**. Enable workflows on the **Actions** tab. Each push to the `master` branch then builds and publishes your site.

**Zensical** is the program that turns the Markdown files into the website.

## Analytics and Student Privacy

This book has no web analytics configured, and its MicroSims do not store student answers. If you add analytics or a **Learning Record Store** (a database of students' learning activity) to your own version, check the rules that apply to your students first, such as FERPA in the United States or GDPR in the European Union, and talk with your organization's privacy officer.

## Feedback

Report errors, broken links or MicroSim problems as an [issue on GitHub](https://github.com/dmccreary/personal-knowledge-graphs/issues), which needs a free account, or use the [Contact](../contact.md) page. Include the page address and what you expected to see.

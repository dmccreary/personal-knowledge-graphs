# Promoting personal agents into the core textbook

December 16, 2026

## Opening prompt

```text
When I first wrote this book, the relationship between a PKG and Personal Agents was somewhat of an afterthought.  As a result, the discussion of PKG and Personal Agents was put at the end in an Appendix [personal-agents](docs/appendices/personal-agents/) .  Now I have decided that the topic of PKG and Personal Agents needs to be part of the core content in the Chapters.  Please make the necessary changes to fold this into the chapter content and remove it from the Appendix.
```

## Session notes

The author reported using GPT-6.3 Astra at Medium effort and was very happy with the detailed analysis of how the change affected the book. Despite the complexity of the task, the author estimated that the session used only about 10% of the tokens in their five-hour context window.

## What changed

The course objectives already covered personal agents. Chapter 1 now introduces the motivation, Chapter 12 shows how agents coordinate through linked notes, and Chapter 13 shows how one writer handles proposals and conflicting edits. Chapter 20 asks students to test that design. The existing chapter numbers stayed intact.

The appendix and its navigation entry were removed. The quizzes, glossary, chapter overview, poster links and agent-team artwork now point readers toward the core material.

## Learning graph impact

The follow-up request added nine concepts and 22 dependencies. The graph grew from 361 to 370 concepts and from 621 to 643 edges. Existing IDs stayed stable. Chapter 12 now covers 27 concepts and Chapter 13 covers 22.

The prototype in Chapter 20 now depends on the single-writer pattern. That dependency affects earlier concepts through multiple paths. For example, the impact score for AI Agent rose from 30 to 53, and the score for Personal Knowledge Graph rose from 21 to 31. Recalculating scores also changed tables in Chapters 1–6 and 9–11.

## Verification

All 370 concepts appear exactly once across the chapter tables. The graph is connected and acyclic, and no prerequisite appears in a later chapter. Schema validation, mascot checks, a clean Zensical build and a strict MkDocs build passed. Both builds rendered the Chapter 12 and 13 tables with the expected scores.

See the [learning graph generation log](learning-graph-generator-1.07-2026-12-16.md) for the scripts and versions used.

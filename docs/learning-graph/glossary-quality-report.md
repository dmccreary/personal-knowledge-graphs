---
title: Glossary Quality Report
description: Quality metrics for the Personal Knowledge Graphs glossary
---

# Glossary Quality Report

## Summary

| Measure | Result |
|---------|--------|
| Entries | 369 (348 new, 21 kept unchanged) |
| Concept list coverage | 361 of 361 concepts |
| Duplicate terms | 0 |
| Alphabetical order (case-insensitive) | Yes, sorted by script |
| Average definition length | 16.5 words (range 8 to 33) |
| Definitions under 15 words | 140 |
| Definitions over 50 words | 0 |
| Example coverage | 261 entries (71%) |
| Cross-references | 91, none broken |
| Flesch-Kincaid grade of definitions (estimate) | 9.7 |

The reading level suits the upper-level undergraduate, graduate and professional audience.

## ISO 11179 Review

The measures above were checked by script. Precision, distinctiveness and freedom from business rules were not scored entry by entry, so this report gives no overall quality score. A sample of 14 entries was read and showed no problems.

Many definitions are shorter than the 20 to 50 word target. They were left concise rather than padded.

## Circularity

The script looked for pairs of definitions that name each other. It did not look for longer chains.

| Pair | Assessment |
|------|------------|
| Edge and Property | Edge mentions that it can have properties, which is an optional feature and not part of what defines an edge. |
| Edge and Labeled Property Graph | Same pattern as above. |

## Recommendations

- Extend the entry for Personal Knowledge Graph (PKG) to cover both meanings of the term. It gives only the note-taking meaning.
- Consider renaming the concept "Personally Identifiable Info" to "Personally Identifiable Information", which is how the chapters write it.
- Check "Folder Versus Tag Versus Link" and "RDF Versus Property Graph". The chapters list them as concepts but have no defining sentence for them.

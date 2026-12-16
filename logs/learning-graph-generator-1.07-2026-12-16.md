# Personal agent concepts in the learning graph

On December 16, 2026, learning-graph-generator v1.07 added IDs 362–366 to Chapter 12 and IDs 367–370 to Chapter 13. All earlier IDs were preserved. Prototype (358) now depends on Single-Writer Pattern (369) because Chapter 20 tests concurrent updates.

The graph has 370 concepts, 643 dependencies and 14 categories. It forms one directed acyclic graph with no isolated nodes. The longest dependency chain has 13 edges. Independent checks matched the CSV, numbered list, JSON, impact scores and all 20 chapter tables. Each concept appears once and every prerequisite is taught in the same or an earlier chapter.

The repository programs used were csv-to-json.py v1.05 and the unversioned analyze-graph.py, taxonomy-distribution.py and validate-learning-graph.py. Book metrics were regenerated with book-metrics.py v0.10. Mascot validation, the clean Zensical build and strict MkDocs build passed.

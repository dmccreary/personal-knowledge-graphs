# Learning Graph Generator Session Log

- **Skill:** learning-graph-generator v1.07
- **Date:** 2026-12-15
- **Book:** Personal Knowledge Graphs

## Steps

1. **Course description assessment:** skipped, because `docs/course-description.md` has `quality_score: 98`. The assessment report is `docs/learning-graph/course-description-assessment.md`.
2. **Concept list:** 361 concepts in 14 areas, reviewed and edited by the author in this session. Removed RDF, RDFS, SPARQL and OWL; added GQL, Legacy Semantic Web Stack, Reification Problems, decision-record concepts and AI meeting notetaker concepts.
3. **Dependencies:** `learning-graph.csv` has 621 edges. Foundational concepts: Data and Graph. A first pass had 43.2% terminal nodes, above the 40% healthy range, so extra prerequisites were added to the capstone and practice concepts. The second pass gave 35.5%.
4. **Quality analysis:** valid DAG, no cycles, no orphans, one connected component, longest chain 13.
5. **Taxonomy:** 14 categories, largest 12.7%.
6. **JSON:** `learning-graph.json` generated and validated against `learning-graph-schema.json` (14 groups, 361 nodes, 621 edges).
7. **Reports:** quality metrics, taxonomy distribution and the learning graph index page.

## Program versions

The Python programs were copied from the skill package at `~/.claude/skills/learning-graph-generator` on 2026-12-15.

- `csv-to-json.py`: VERSION 1.05, which computes the Concept Impact Score.
- `analyze-graph.py`, `taxonomy-distribution.py`, `validate-learning-graph.py` and `add-taxonomy.py`: no version number in the file. They match the skill package v1.07 as copied that day.

## Sanity check

The top concepts by Concept Impact Score are Data, Information, Entity, Graph, Note, Knowledge, Edge, Large Language Model, Plain Text and Integration. All are foundational, so the edge direction is correct.

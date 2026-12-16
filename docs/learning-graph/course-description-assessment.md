# Course Description Quality Assessment

This report scores [the course description](../course-description.md) against the rubric used by the `course-description-analyzer` skill. It is a self-assessment by the same agent that rewrote the description, so treat the score as a checklist result, not an independent review.

- **Course:** Personal Knowledge Graphs: Tools, Evidence, and Enterprise Integration
- **Assessed:** December 15, 2026 (revised the same day to cover newer AI-native tools, source-grounded chat, agent memory graphs and service shutdown risk, then to add AI meeting notetakers as their own topic, then to add decision records, decision history and decision prediction as a key topic)
- **Quality score:** 98 / 100

## Scoring Breakdown

| Element | Possible | Score | Notes |
|---|---|---|---|
| Title | 5 | 5 | Names the subject and the three emphases |
| Target audience | 5 | 5 | Specific roles and level |
| Prerequisites | 5 | 5 | States what is and is not assumed |
| Main topics covered | 10 | 9 | Ten topics. The order follows teaching sequence, but dependencies between topics 5 to 9 are not stated |
| Topics not covered | 5 | 5 | Seven explicit exclusions |
| Learning outcomes header | 5 | 5 | Uses the standard lead-in sentence |
| Remember | 10 | 9 | Six outcomes. Two are tied to tool details that date quickly |
| Understand | 10 | 10 | Six outcomes with explanations and interpretation |
| Apply | 10 | 10 | Includes writing simple Cypher and GQL queries |
| Analyze | 10 | 10 | Five outcomes, including a change between 2022 and 2026 |
| Evaluate | 10 | 10 | Five outcomes with criteria |
| Create | 10 | 10 | Four outcomes and four capstone ideas |
| Descriptive context | 5 | 5 | Three-paragraph overview with purpose and scope |
| **Total** | **100** | **98** | |

## Concept Generation Readiness

The description should support about 200 concepts for the learning graph.

| Topic area | Expected concepts | Likely concept examples |
|---|---|---|
| Two meanings of PKG | 10 to 15 | personal knowledge graph, personal knowledge base, ecosystem, data ownership |
| Note-taking foundations | 20 to 25 | wiki link, backlink, tag, folder, Zettelkasten, second brain, atomic note |
| Graph and representation | 25 to 30 | vertex, edge, property, labeled property graph, Cypher, GQL, graph pattern, SKOS |
| Open formats and structure | 15 to 20 | Markdown, alias, properties, typed link, canvas, database view |
| The tools | 30 to 35 | vault, block, workspace, Type, source-grounded chat, agent memory, service shutdown risk |
| AI and agents | 20 to 25 | MCP, agent, skill, retrieval, LLM wiki, grounding |
| AI meeting notetakers | 10 to 15 | transcript, summary, action item, decision, meeting brief, recording consent |
| Decision records, history and prediction | 15 to 20 | decision record, decision history, decision prediction, rationale, supersedes link, prediction baseline |
| Evidence about practice | 15 to 20 | primary source, secondary source, case study, self-selection, retrieval route |
| Integration patterns | 20 to 25 | import, export, flat file, autocomplete, NLP service |
| Enterprise integration | 15 to 20 | enterprise knowledge graph, Chief Knowledge Officer, merge problem, metrics |
| Security, privacy, ownership | 10 to 15 | role-based access control, local-first, data leakage |

The total estimate is 205 to 265, which meets the target. The concept list now has 370 concepts, which is above the estimate because the list also includes concepts from the integration and enterprise pages already in the book.

## Strengths

- Every Bloom's level has at least four concrete, assessable outcomes.
- The "Topics Not Covered" section prevents scope creep into database administration and model training.
- The description names its evidence standard, so the learning graph can include source grading as concepts.

## Gaps to Consider

- Decision prediction is a newer topic for this book, and no research on predicting decisions from personal or team records was gathered for this edition. The chapter should present it as an open question with explicit tests and risks, and the evidence page should be extended before any claim about accuracy is made.
- The Apply gap noted earlier is closed: the description now includes Cypher and GQL query outcomes. The integration pages still describe RDF and labeled property graphs, so the query examples in the book should be checked to use Cypher and GQL consistently.
- Tool details in the Remember level will go out of date. The learning graph should treat tool releases as examples of concepts, not as concepts.
- The description assumes the author reviews the 2026 tool and evidence claims. The pages that back them are marked with source grades in [the evidence page](../evidence/index.md).

## Recommendation

The score is above the 85-point threshold. The next step in the pipeline is the `learning-graph-generator` skill.

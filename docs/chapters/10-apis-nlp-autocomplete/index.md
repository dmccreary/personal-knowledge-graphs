---
title: "APIs, NLP Services and Autocomplete"
description: "Web services, APIs, webhooks and plugins around a PKG, NLP services, and autocomplete judged by acceptance rate, response time and cost"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:57:22"
version: 1.11
---

# APIs, NLP Services and Autocomplete

## Summary

This chapter covers the interfaces and services around a PKG: web services and REST APIs, webhooks, plugins and local APIs, and a PKG API. It then covers NLP services such as named entity recognition and entity linking, and autocomplete. After it, students can evaluate a suggestion service by its acceptance rate, response time and cost per request.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Text Extraction | 6 |
| API | 85 |
| Plugin | 2 |
| Local API | 1 |
| Response Time | 1 |
| Cost per Request | 1 |
| REST API | 1 |
| Web Service | 6 |
| NLP Service | 5 |
| Named Entity Recognition | 2 |
| Entity Linking | 1 |
| Autocomplete | 2 |
| Suggestion Acceptance Rate | 1 |
| Plugin Integration | 1 |
| Webhook | 1 |
| Personal Knowledge Graph API | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 3: Graph Foundations for Linked Notes](../03-graph-foundations/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)
- [Chapter 9: Importing, Exporting and Mapping Notes](../09-import-export-mapping/index.md)

---

!!! mascot-welcome "Your notes get helpers"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? Increasingly, a helpful service suggests the answer while you are still typing. By the end of this chapter you will know the plumbing behind such helpers and how to decide whether one is helping or merely interrupting.

Chapter 9 moved notes in bulk. This chapter covers the live connections: how programs ask each other for data as you work, and how language services turn free text into links.

## APIs and Web Services

An **API** (application programming interface) is a defined way for one program to request data or actions from another. It states what can be asked, how to ask and what comes back. It lets a program use a note collection without knowing how the notes are stored.

A **web service** is an API offered over a network using web protocols. A **REST API** is a common style of web service in which each thing has an address (a URL) and the standard web methods act on it: `GET` reads, `POST` creates, `PUT` or `PATCH` changes and `DELETE` removes. Responses are usually JSON.

Worked example, against an imaginary note service:

```bash
curl -H "Authorization: Bearer $NOTES_TOKEN" "https://notes.example.org/api/notes?title=Order%20API"
```

The request asks for notes with a given title. The header carries an access token, held in an environment variable so that it is not typed into the command. The reply might be:

```json
{ "notes": [ { "id": "sys-0042", "title": "Order API",
               "links": ["db-0001"], "updated": "2026-12-01" } ] }
```

The reply carries identifiers, so a second request for `db-0001` follows the link. That is graph traversal performed over a network, one request per step, which is why APIs often offer a way to fetch neighbors in one call.

A **local API** is served by an application running on your own computer and reachable only from it. Anytype offers one, protected by a key that the user generates. A local API keeps data on the machine, but any program holding the key can read whatever the key allows, so treat the key like a password and grant the narrowest access available.

## Webhooks and Plugins

A **webhook** reverses the direction of a request: you give a service an address, and it calls *you* when something happens. Instead of asking every minute whether a meeting has finished, your pipeline is told. A webhook receiver should confirm that the call really came from the expected service, usually by checking a signature, and should cope with the same event arriving twice.

A **plugin** is an add-on that runs inside an application to extend it. Plugins draw new views, add commands and connect to outside services. **Plugin integration** is using a plugin as the bridge between a note tool and another system, such as pulling calendar events into daily notes. It is often the quickest route, with a caution: a plugin usually runs with the application's own access, so it can read your whole vault and may send data elsewhere. Install few, prefer maintained ones and check what each sends.

| Mechanism | Who starts the exchange | Where it runs | Good for |
|---|---|---|---|
| REST API | The client asks | A server | Reading and writing on demand |
| Webhook | The service calls | Your receiver | Reacting to events |
| Plugin | The user or application | Inside the app | Adding features to the editor |
| Local API | A program on your machine | Your computer | Scripts and agents near the data |

## A Personal Knowledge Graph API

A **Personal Knowledge Graph API** is an interface designed around the operations a PKG needs: add a statement, find an entity, list its relationships, control who may access them. A 2024 research paper by Bernard and colleagues describes a PKG API with a client in which users manage personal data through natural-language statements, a service interface and an RDF vocabulary that includes access rights and provenance. It describes a design, not evidence that people use it.

Even a modest version is useful. These five operations cover most needs:

1. `find(name)`: return matching entities, including by alias.
2. `neighbors(id, type)`: return connected entities, optionally by relationship type.
3. `add(subject, relation, object, source)`: record a statement with provenance.
4. `update(id, property, value)`: change a property.
5. `permissions(id)`: say who may read or change the item.

Note that `add` requires a source. Making provenance a required argument is far easier than collecting it later.

## Text Extraction and NLP Services

**Text extraction** is getting plain text out of another form: a PDF, a web page, a scanned image or an audio recording. It comes first because later steps work on text. It is also where silent errors enter, such as columns read in the wrong order or a misheard name.

An **NLP service** (natural language processing) is a service that analyzes text and returns structure: the language, the topics, key phrases, the entities mentioned or a summary. You send text and receive annotations, often with confidence scores. Sending text to an outside service shares its content, a matter for Chapter 11.

**Named entity recognition** (NER) finds spans of text that name things and assigns each a category. **Entity linking** then decides *which* entity each span refers to, matching it to a note or a registry entry. The two steps are easy to confuse.

```text
Text:     "Ana asked whether Atlas can move to the Dublin region."
NER:      Ana [PERSON]   Atlas [PRODUCT or PROJECT]   Dublin [LOCATION]
Linking:  Ana    -> note "Ana Silva"
          Atlas  -> note "Project Atlas"  (not the book of maps)
          Dublin -> note "Dublin region"
```

Entity linking is the entity resolution of Chapter 9 applied to text. It depends heavily on what is already in your graph: aliases and neighbors give it the context to choose correctly.

## Autocomplete

**Autocomplete** suggests completions while you type. In a PKG the most valuable suggestion is a *link to something that already exists*, because it saves keystrokes and prevents duplicates. Prefixes can say what kind of thing is wanted.

| Trigger | Suggests | Source |
|---|---|---|
| `[[` | Any note in your graph | Your PKG |
| `@` | A person | An employee directory |
| `g:` | A business term | A company glossary |
| `#` | A tag | Your tag list |

Suggestions are useful only when the list is short and well ordered. Limit the scope, for example to people in your current project, and rank by how recently and how often you have used them. Start with one or two sources, measure and add more only if the first are used.

!!! mascot-thinking "A suggestion is a tiny interruption"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Each pop-up spends a little of your attention whether or not you take it. The question is never "is this suggestion correct?" alone, but "was it worth the glance?"

## Judging a Suggestion Service

Three measures tell you most of what you need.

**Suggestion acceptance rate** is the share of suggestions shown that the user accepts:

```text
acceptance rate = suggestions accepted / suggestions shown
```

**Response time** is how long a suggestion takes to appear after the keystroke. **Cost per request** is what each call costs, whether in money, service credits or battery.

The author's earlier book chapter on enterprise integration, reproduced in this site's [appendix](../../appendices/chapter-14/index.md), proposes two working targets: an acceptance rate of at least about 30 percent, below which suggestions tend to annoy more than help, and a response within about 100 milliseconds for as-you-type use. Treat these as practitioner heuristics to test, not as established thresholds.

Worked example with illustrative numbers. Two services run for a week.

| Measure | Service A | Service B |
|---|---|---|
| Suggestions shown | 2,000 | 600 |
| Accepted | 360 | 270 |
| Acceptance rate | 18% | 45% |
| Typical response time | 40 ms | 600 ms |
| Cost per request | 0.00001 | 0.002 |
| Cost for the week | 0.02 | 1.20 |
| Cost per accepted suggestion | about 0.00006 | about 0.0044 |

A accepts too little and interrupts often. B is liked but too slow for the typing loop and about 80 times more costly per accepted suggestion. A sensible design uses a fast, cheap method such as A's while typing, after narrowing its scope to raise acceptance, and runs something like B overnight to propose links for review.

#### Diagram: Autocomplete Service Evaluator

<iframe src="../../sims/autocomplete-service-evaluator/main.html" width="100%" height="666px"></iframe>

[Run Autocomplete Service Evaluator Fullscreen](../../sims/autocomplete-service-evaluator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Autocomplete Service Evaluator</summary>
Type: microsim
**sim-id:** autocomplete-service-evaluator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess four suggestion services against stated targets for acceptance rate, response time and weekly cost, and recommend a use for each.

**Prerequisites:** acceptance rate, response time, cost per request (section above).

**Evidence of Mastery:** For each service the learner chooses "Use while typing", "Use in a nightly batch" or "Do not use". A choice is correct when it matches the table. Mastery is 3 of 4.

**Misconceptions:** (1) The most accurate service is always best. (2) A cheap service is worth running even if rarely accepted.

**Instructional Rationale:** Recommending under several criteria requires weighing them, not reading one number.

**Content:**

Targets: acceptance rate >= 30%; response time <= 100 ms for typing; weekly cost <= 2.00 units.

| Service | Shown | Accepted | Response ms | Cost per request | Correct choice | Why |
|---|---|---|---|---|---|---|
| Titles | 1000 | 420 | 20 | 0.00001 | Use while typing | Meets all targets |
| Glossary | 800 | 280 | 90 | 0.0005 | Use while typing | 35%, fast enough, 0.40 weekly |
| Model suggester | 500 | 260 | 900 | 0.002 | Use in a nightly batch | 52% and 1.00 weekly but too slow to type against |
| Web lookup | 1500 | 90 | 300 | 0.002 | Do not use | 6% and 3.00 weekly |

**Provenance:** Synthetic figures labeled "illustrative". The 30% and 100 ms targets are the practitioner heuristics cited in this chapter.

**Rules:** Acceptance rate = accepted / shown. Weekly cost = shown x cost per request. A service with acceptance below 30% is not used. One that passes acceptance and cost but exceeds 100 ms goes to batch.

**Learner Activity:**

1. The learner computes or reveals each service's rate and cost.
2. The learner chooses a use for each.
3. The learner changes the acceptance target (min 10%, max 60%, step 5%, default 30%) and sees which recommendations change; this is exploration, not scored.

**Feedback:** One attempt per service, with the reason. Score "n of 4".

**Starting State:** The four services' raw figures and "Which would you let interrupt you?"

**Chapter Anchors:** Targets of about 30 percent acceptance and about 100 ms.
</details>

## Key Takeaways

- APIs let programs use your notes; REST is a common web style and local APIs keep traffic on your machine.
- Webhooks call you when something happens; plugins extend the editor and inherit its access.
- A PKG API should treat provenance and permissions as first-class.
- Extract text, then recognize entities, then link them to the right ones.
- Judge autocomplete by acceptance rate, response time and cost together.

!!! mascot-celebration "Well connected"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now read an API call, separate recognizing a name from linking it and judge a suggestion service with numbers. Hoot-hoot, that's a keeper!

[See Annotated References](./references.md)

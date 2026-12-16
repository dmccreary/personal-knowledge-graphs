---
title: "Language Models, AI Assistants, Agents and MCP"
description: "Language models, embeddings and retrieval-augmented generation, personal agents working together through a PKG, instruction files and skills, and the Model Context Protocol"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:58:35"
version: 1.11
---

# Language Models, AI Assistants, Agents and MCP

## Summary

This chapter explains language models, prompts, context windows, embeddings and semantic search, and how retrieval-augmented generation and source-grounded chat tie answers to sources. Students trace how a personal agent uses tools and the Model Context Protocol to reach notes, explain how several agents coordinate through a shared graph and identify what limits their answers.

## Concepts Covered

This chapter covers the following 27 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Large Language Model | 216 |
| Prompt | 59 |
| AI Assistant | 57 |
| Context Window | 1 |
| Embedding | 5 |
| Semantic Search | 4 |
| Retrieval-Augmented Generation | 3 |
| Grounding | 2 |
| Source-Grounded Chat | 1 |
| Hallucination | 1 |
| Tool Calling | 60 |
| AI Agent | 53 |
| Agent Instruction File | 10 |
| Agent Skill | 2 |
| Model Context Protocol | 6 |
| MCP Server | 1 |
| MCP Client | 1 |
| Command-Line Interface | 1 |
| URI Scheme | 1 |
| Model Router | 1 |
| Bring Your Own AI | 1 |
| AI Credits | 1 |
| Personal Agent | 10 |
| Centralized Notes | 5 |
| Connected Notes | 5 |
| Personal Agent Role | 9 |
| Agent Coordination via a PKG | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 2: Note-Taking Methods and Linked Notes](../02-note-taking-methods/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 5: Property Graphs, Cypher and GQL, and the Legacy Semantic Web](../05-property-graphs-queries/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)
- [Chapter 10: APIs, NLP Services and Autocomplete](../10-apis-nlp-autocomplete/index.md)

---

!!! mascot-welcome "A very well-read stranger"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom? A language model has read an astonishing amount and has never once seen your notes, unless something hands them over. By the end of this chapter you will describe exactly how that handover happens and what limits the answers.

The earlier chapters built a graph of what you know. This chapter explains the technology that increasingly reads it: language models, the methods that feed them your material and the protocols that let them act.

## Large Language Models

A **large language model** (LLM) is a program that has learned statistical patterns from a very large body of text and uses them to continue a piece of text. It works in units called **tokens**, which are words or parts of words. Given the tokens so far, it estimates what is likely to come next, chooses one and repeats.

That simple loop, at large scale and with further training to follow instructions, produces systems that summarize, translate, answer questions, write code and hold a conversation. Three properties follow from how they work, and they shape everything about using them with notes:

1. **The model's built-in knowledge is frozen** at the end of its training and does not include your private notes.
2. **It produces plausible text**, which is often true and is not guaranteed to be.
3. **It works from what is in front of it.** Material placed in the input can be used and quoted.

This book treats models as users of these tools see them; training and internals are out of scope.

Worked example. Ask a model, with nothing else supplied, "Why did we reject vendor B?" It cannot know. It may say so, or it may offer typical reasons vendors are rejected, phrased as if about yours. Now supply Sam's note, "Vendor B cannot keep data in the EU," with the same question. The answer can be correct and can cite the note. The model is the same; the difference is what it was given.

## Prompts, Context Windows and AI Assistants

A **prompt** is the input given to a model: your question or instruction, together with any material and standing directions. A good prompt states the task, supplies the needed material and says what form the answer should take.

```text
Using only the notes below, list each decision, its date and its owner.
If a note does not state an owner, write "not stated".

[notes pasted here]
```

The second sentence matters: it gives the model something better to do than guess.

The **context window** is the maximum amount of text, measured in tokens, that a model can consider at once, covering the instructions, supplied material, conversation so far and reply. A large vault does not fit, and even when much material fits, the relevant sentence can be given too little weight among the rest. Choosing *what* to include is therefore a central design problem.

An **AI assistant** is an application that wraps a model in a conversation, often with memory, file upload and other features. The assistant is the product; the model is a component of it. Many assistants and note tools use a **model router**, which picks a model for each request based on the task, trading quality against cost and speed. **AI credits** are a vendor's unit for metering model use, so that heavier requests consume more. **Bring your own AI** means connecting your own model account or key to a tool instead of using the vendor's. It can change who bills you, which provider sees your content and under what terms.

## Embeddings and Semantic Search

An **embedding** is a list of numbers that represents a piece of text, produced by a model so that texts with similar meaning get nearby numbers. You do not need the mathematics to use the idea: every note, or section of a note, gets a position, and closeness stands for similarity.

**Semantic search** finds material by comparing the embedding of your query with the embeddings of stored pieces, returning the closest. It differs from keyword search:

| Query: "why did the checkout slow down?" | Keyword search | Semantic search |
|---|---|---|
| Note: "Nightly report locks the orders table; order API times out" | No shared words, missed | Likely found |
| Note: "Checkout page redesign, colour choices" | Found, irrelevant | Ranked lower, one hopes |

Semantic search is good at paraphrase and weak at exactness. An error code, a part number or a person's initials are better found by keywords. Similarity is also not relevance: two notes can say opposite things in very similar words. Good systems combine both methods, and your links and tags remain a third route that depends on neither.

## Retrieval-Augmented Generation and Grounding

**Retrieval-augmented generation** (RAG) is the pattern of first *retrieving* relevant material and then asking a model to *generate* an answer from it:

1. Split notes into pieces and compute an embedding for each.
2. When a question arrives, retrieve the closest pieces.
3. Place them in the prompt with the question.
4. Generate an answer that refers to them.

**Grounding** is tying an answer to specific sources, so that each statement can be checked against something. **Source-grounded chat** is an assistant that answers from a set of sources you chose and attributes its statements to them. NotebookLM, also shown as Gemini Notebook, is described by Google as generating output from user-provided sources with attribution.

A **hallucination** is output that is fluent and confident but false or unsupported. Grounding reduces the risk and does not remove it. A model may misread a retrieved passage, combine two notes about different things or cite a source that does not say what is claimed. Retrieval can also fail silently: if the right note is not retrieved, the answer is built without it.

!!! mascot-warning "A citation is a promise, not a proof"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A footnote beside a sentence shows where to look, not that the source agrees. Open the cited note for anything you will act on, and ask what might have been left out of retrieval.

#### Diagram: Retrieval Augmented Generation Over Notes

<iframe src="../../sims/rag-over-notes/main.html" width="100%" height="776px"></iframe>

[Run Retrieval Augmented Generation Over Notes Fullscreen](../../sims/rag-over-notes/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Retrieval Augmented Generation Over Notes</summary>
Type: microsim
**sim-id:** rag-over-notes<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine a retrieval-augmented answer over five notes and locate whether each of three flawed answers failed at retrieval or at generation.

**Prerequisites:** embedding, semantic search, retrieval-augmented generation, grounding, hallucination (sections above).

**Template:** https://github.com/dmccreary/learning-graphs/tree/main/docs/sims/rag-step-through

**Evidence of Mastery:** For three cases the learner chooses "Retrieval failed" or "Generation failed". Mastery is 3 of 3.

**Misconceptions:** (1) A cited answer cannot be wrong. (2) Every wrong answer is the model inventing things.

**Instructional Rationale:** Inspecting the retrieved pieces and the answer separately breaks the pipeline into its parts.

**Content:**

Notes: N1 "Vendor B cannot keep data in the EU (4 March)". N2 "Vendor B offers the lowest price (20 February)". N3 "Reporting moves to a read replica (12 June)". N4 "Vendor A meets EU residency (6 March)". N5 "Lunch options near the office".

Similarity scores are fixed for each case. The top two notes are retrieved.

| Case | Question | Scores N1 to N5 | Retrieved | Answer shown | Correct diagnosis | Why |
|---|---|---|---|---|---|---|
| 1 | Why did we reject vendor B? | 0.55, 0.80, 0.10, 0.62, 0.05 | N2, N4 | "Vendor B was rejected on price [N2]" | Retrieval failed | N1 was not retrieved |
| 2 | Does vendor B keep data in the EU? | 0.90, 0.40, 0.08, 0.70, 0.02 | N1, N4 | "Yes, vendor B meets EU residency [N4]" | Generation failed | N4 is about vendor A |
| 3 | When does reporting move to the replica? | 0.12, 0.08, 0.91, 0.20, 0.04 | N3, N4 | "It moves on 4 March [N3]" | Generation failed | N3 says 12 June |

The learner can change the number of retrieved notes: min 1, max 5, step 1, default 2.

**Provenance:** Synthetic notes, scores and answers, labeled "illustrative".

**Rules:** The notes with the highest k scores are retrieved; ties go to the lower note number. In case 1 with k of 3 or more, N1 is retrieved and the sim says the question can now be answered.

**Learner Activity:**

1. The learner reads the question, retrieved notes and answer.
2. The learner diagnoses the failure.
3. The learner changes k and sees which notes are retrieved.

**Feedback:** One attempt per case, with the reason. Score "n of 3".

**Starting State:** Case 1 with k of 2 and "The answer has a citation. Is it right?"

**Chapter Anchors:** Retrieval can fail silently; a citation does not prove support.
</details>

## Tool Calling and AI Agents

**Tool calling** lets a model ask for a function to be run. The application describes the available tools (name, purpose, inputs). The model replies with a request such as "call `search_notes` with query *vendor B*." The application runs it, returns the result and the model continues. The model never runs anything itself; software you control does, and can refuse.

An **AI agent** is a system that uses a model to pursue a goal over several steps, choosing tools, observing results and deciding what to do next. An assistant answers; an agent acts. "Summarize this week's incident notes, link them to the systems involved and draft follow-ups" requires searching, reading, writing and checking. The same autonomy that makes agents useful means an early mistake can be repeated through later steps.

An **agent instruction file** is a text file, often Markdown, that tells agents how to work in a particular folder or project: the structure, the conventions, what not to do. `AGENTS.md` and `CLAUDE.md` are common names. An excerpt:

```markdown
# Rules for this vault
- One note per concept. Search before creating a note.
- Decision notes need: status, owner, date.
- Never edit files in raw/.
```

An **agent skill** is a packaged, reusable set of instructions, sometimes with scripts, that an agent loads when a task calls for it, such as "file a meeting note" or "run a weekly review." The instruction file sets standing rules; a skill teaches a procedure.

## Personal Agents and the PKG

A **personal agent** is an AI agent that works on one person's behalf across tasks and over time. Suppose Sam asks every Monday, “What should I bring up with Maria this week?” The answer changes as people make promises, finish tasks and reschedule meetings. Where can the agent look on Monday to find out what happened on Friday?

### One Record, Many Paths

On Friday, Maria wrote, “I'll check the reporting job on the replica by Tuesday.” Sam's calendar lists a Monday meeting with Maria Chen. Sam also works with a Maria Ortiz. A search for *Maria* finds both people, and a search for *Monday* misses the promise entirely.

Sam keeps **centralized notes** by giving each task one authoritative record. The original email can stay in the inbox. The task in Sam's PKG holds its status and a link to that email. A [local folder of Markdown files](../06-open-formats-storage/index.md) can serve as this common record.

Sam creates **connected notes** by linking the meeting and the task to the same person. After checking the sender's address, Sam can follow the first two links to the task. From there, one link leads to the evidence and another to the project.

| Start | Follow this relationship | Arrive at |
|---|---|---|
| Monday review | Has attendee | Maria Chen |
| Maria Chen | Owns | Check reporting job |
| Check reporting job | Has source | Friday's email |
| Check reporting job | Concerns | Reporting project |

The calendar agent can now put “Ask Maria Chen about Tuesday's check” in Sam's brief. If Maria finishes early and Sam marks the task done, the next brief can omit it. The email and calendar agents can use the same task status. If the owner link is missing, a brief built along this path can miss the promise even when every file is in one folder.

!!! mascot-thinking "Whooo’s linked to whom?"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Imagine that Maria Ortiz also attends on Monday. Both people now have an attendee link, but only the owner link tells you who made the promise.

Explore [A Folder of Files, a Graph of Knowledge](../../posters/folder-of-files-graph-of-knowledge/index.md). Pick a question that needs two links and name the intermediate record that makes the answer possible.

### Who Keeps the Graph Current?

Filing, linking and checking for duplicates take time. A **personal agent role** defines a job, the sources the agent may consult and the changes it can propose. One program can play several roles.

| Role | What it reads | What it proposes |
|---|---|---|
| Contacts | Approved contact details and signatures | Update an employer or flag a possible duplicate |
| Calendar | Invitations and project dates | Link a meeting to attendees and flag a conflict |
| Email | Selected messages | Record a commitment with its due date and source |
| Meeting | A transcript and existing tasks | Update an action item or draft a decision record |
| Gardening | Note titles and links | Connect an orphan note or suggest a merge |

**Agent coordination via a PKG** means that agents use shared records and links to pick up where another agent left off. For example, a meeting agent can attach a transcript to Monday's review and follow the attendee link Sam already checked. It can look up the open task before proposing a second copy.

In [Meet Your Agent Team](../../posters/your-agent-team/index.md), use **Explore** to find who prepares a travel estimate and who tracks spending. Switch to **Quiz** and match the tasks to their owners. Which record should both agents consult if the travel estimate changes?

The roles tell Sam which tools each agent needs. The next section shows how an agent can reach those tools. [Chapter 13](../13-agent-access-llm-wiki/index.md#many-readers-one-writer) follows two proposals all the way back into the graph.

## The Model Context Protocol

Without a standard, every assistant needs a custom connection to every data source. The **Model Context Protocol** (MCP) is an open standard, introduced by Anthropic in November 2024, for connecting AI applications to data sources and tools. An **MCP server** exposes capabilities: tools that can be called, data that can be read and prompt templates. An **MCP client** is the part of an AI application that connects to servers and passes their tools to the model.

```text
Your question
   -> AI application (contains the MCP client)
        <-> model: decides which tool to call
        <-> MCP server for your notes: search_notes, read_note
               <-> your vault
```

A server defines the boundary of what an agent can do. A server offering only `search_notes` and `read_note` cannot delete anything, whatever the model asks. Whatever it *does* return is sent on to the model, so content leaves your machine if the model is remote.

Two other routes reach notes without MCP. A **command-line interface** (CLI) is a program operated by typed commands, which an agent with shell access can run. A **URI scheme** is a link that opens an application and asks it to do something, in the form `appname://action?parameters`. Obsidian offers both, and added commands in version 1.15 to append or prepend text under a heading.

| Route | What the agent needs | Limit set by |
|---|---|---|
| Direct file access | Permission to read the folder | The file system |
| Command line | A shell | The commands allowed |
| URI scheme | The ability to open links | The actions the app accepts |
| MCP | A client and a server | The server's tools and credentials |

## Worked Example: One Request, Step by Step

Sam types: *"What did we decide about the reporting job, and is anything still open?"* Here is what a tool-using agent does with an MCP server that offers `search_notes` and `read_note`. The trace is illustrative.

| Step | Who acts | What happens |
|---|---|---|
| 1 | Application | Sends the question, the tool descriptions and the instruction file to the model |
| 2 | Model | Requests `search_notes("reporting job")` |
| 3 | Server | Returns five titles with one-line extracts |
| 4 | Model | Requests `read_note` for *Move reporting to a read replica* |
| 5 | Server | Returns the note, which links to *Read replica proposal* |
| 6 | Model | Requests `read_note` for the proposal |
| 7 | Model | Answers with the decision, its date and one open question, naming both notes |

Three things are worth noticing. First, the model never touched a file; every read went through the server, which could have refused. Second, step 6 happened only because step 5 showed a link. The graph you built by hand guided the agent's traversal. Third, everything returned in steps 3, 5 and 6 went into the model's context, so those extracts and notes left the machine if the model is hosted elsewhere.

Now suppose the decision had been recorded only in a note titled *Misc, June*. The search in step 3 might not return it, and the agent would answer from the proposal alone, perhaps reporting the decision as still pending. Nothing in the answer would reveal the gap. A clear title and a link from the *Reporting job* note would have prevented it, which is why the habits of Chapter 2 still matter when a machine does the reading.

### Fitting the Budget

The same request shows the context window at work. Suppose the window holds 100,000 tokens, the instructions and tool descriptions use 3,000 and a typical note uses 800. The arithmetic allows about 120 notes, but the reply and the conversation need room too. A vault of 2,000 notes is about 1.6 million tokens, sixteen times the window. The agent *must* choose, and search quality, titles and links decide what it chooses. The figures are illustrative; real window sizes vary by model and change often.

## What Limits an Agent's Answers

When an answer about your notes is weak, check these in order: whether the agent could *access* the right notes; whether it *retrieved* them; whether they *fit* in the context window; whether the notes themselves *say* what you need; and only then whether the model *reasoned* well. A graph with clear titles, types and links helps at nearly every step.

## Key Takeaways

- A language model predicts text; it knows your notes only when they are supplied.
- The context window limits what can be considered, so selection matters.
- Embeddings let search match meaning; keywords still win for exact strings.
- RAG and grounding tie answers to sources but do not guarantee them.
- Agents call tools in a loop; instruction files and skills guide them.
- Personal agents can coordinate across days by following links to the same people, tasks and sources in a PKG.
- MCP connects clients to servers, and a server's tools bound what an agent can do.

!!! mascot-celebration "Introductions made"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now trace a question from prompt to retrieval to answer, tell an assistant from an agent and name the parts of MCP. That well-read stranger is a little less strange.

[See Annotated References](./references.md)

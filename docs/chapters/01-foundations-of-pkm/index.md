---
title: "Foundations of Personal Knowledge Management"
description: "Data, information and knowledge, tacit and explicit knowledge, personal knowledge management, and the basic acts of capturing and retrieving notes"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:50:34"
version: 1.11
---

# Foundations of Personal Knowledge Management

## Summary

This chapter defines the terms the rest of the book relies on: data, information, knowledge, and the difference between tacit and explicit knowledge. It introduces personal knowledge management, information overload, the Memex and the second brain, and the basic acts of capturing and retrieving notes. After it, students can explain what a personal knowledge base is and why people keep one.

## Concepts Covered

This chapter covers the following 18 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Data | 1705 |
| Information | 1085 |
| Knowledge | 198 |
| Tacit Knowledge | 3 |
| Explicit Knowledge | 3 |
| Knowledge Worker | 38 |
| Personal Knowledge Management | 36 |
| Personal Information Management | 1 |
| Information Overload | 1 |
| Mental Model | 3 |
| Memex | 1 |
| Extended Mind | 2 |
| Second Brain | 1 |
| Note | 319 |
| Note-Taking | 54 |
| Capture | 9 |
| Retrieval | 92 |
| Personal Knowledge Base | 42 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Meet Zettel"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Hello, I'm Zettel, an owl who keeps one index card tucked behind my ear and has, so far, never remembered what is on it. Whooo's linked to whom? You will find me doing six jobs in this book:

    1. **Welcome:** I open each chapter by saying why it matters.
    2. **Think:** I slow down with you when an idea changes how to see the problem.
    3. **Tip:** I point out a shortcut that saves effort.
    4. **Warn:** I flag a common mistake before you make it.
    5. **Encourage:** I keep you company when the material is hard.
    6. **Celebrate:** I name what you can now do at the end of a chapter.

    If I'm not doing one of those six things, I'm not in the chapter.

This chapter gives you the words the rest of the book is built from. You will separate data from information and knowledge, see which kinds of knowledge can be written down, and meet the two acts that every note system has to support: putting something in and getting it back out.

## Data, Information and Knowledge

**Data** are recorded symbols that have not yet been given a meaning: numbers, characters, timestamps, pixels, audio samples. The string `42` is data. So is `2026-03-14`, and so is the word `mercury`. Each can be stored, copied and compared, but none of them tells you what to do. Is `42` a temperature, an age or a room number? Is `mercury` a planet, a metal or a project code name at your company?

Data are not worthless because they lack meaning. They are the raw material that every later step depends on. If a meeting date is recorded wrongly, no amount of clever linking will repair the conclusions drawn from it. Three properties of data are worth checking before you rely on them:

- **Accuracy.** Does the symbol record what actually happened?
- **Completeness.** Is anything missing that you will need later, such as a unit or a date?
- **Origin.** Where did it come from, and could you go back and check?

**Information** is data placed in a context that gives it meaning. Add a unit, a subject and a time to `42` and you get "the server room was 42 °C at 03:00 on 14 March." Now the number answers a question. The same data can become different information in a different context: `42` next to a column headed "open support tickets" means something else entirely.

Context usually comes from structure around the value. A column heading in a spreadsheet, a field name in a form and the title of a note all supply it. This is why a note that says only "ask about the 42 problem" is so often useless three weeks later. The data survived, but the context that made it information stayed in your head and then left.

**Knowledge** is information that a person can use to explain, decide or act, because it is connected to other things that person already understands. "The server room was 42 °C at 03:00" is information. Knowing that the cooling unit cycles off during a scheduled power test, that the test runs on the second Saturday of the month, and that 42 °C is above the point where your storage vendor voids its warranty is knowledge. It tells you what will happen next month and what to do about it.

The difference lies mostly in the connections. A fact that is linked to causes, examples, exceptions and consequences can be applied to a new situation. A fact on its own can only be repeated. That observation is the reason this book is about *graphs*: a graph is a way of recording connections explicitly, so that they do not live only in one person's memory.

The table below summarizes the three levels, using one worked example that runs from raw symbols to a decision.

| Level | What it is | Worked example | What you can do with it |
|---|---|---|---|
| Data | Symbols without context | `42`, `03:00`, `14-03` | Store, sort, compare |
| Information | Data in context | Server room was 42 °C at 03:00 on 14 March | Answer "what happened?" |
| Knowledge | Connected, usable information | The monthly power test stops cooling, so move the test or add a fan | Explain, predict, decide |

!!! mascot-thinking "The node of the matter"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice that nothing new was *recorded* between the second and third rows of that table. What changed was what the fact was connected to, and connections are exactly what a graph can hold.

One caution applies. These three levels are a useful ladder, not a law of nature. Researchers argue about the boundaries, and the same sentence can be information to a newcomer and obvious background to an expert. Use the levels to ask a practical question of any note: will a reader, including you next year, have enough context and connection to act on it?

Try the distinction on your own material with the sorter below.

#### Diagram: Data Information Knowledge Sorter

<iframe src="../../sims/data-information-knowledge-sorter/main.html" width="100%" height="616px"></iframe>

[Run Data Information Knowledge Sorter Fullscreen](../../sims/data-information-knowledge-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Data Information Knowledge Sorter</summary>
Type: microsim
**sim-id:** data-information-knowledge-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify nine statements as data, information or knowledge, getting at least seven correct on the first attempt.

**Prerequisites:** data, information, knowledge (section "Data, Information and Knowledge" above).

**Template:** https://github.com/dmccreary/infographics/tree/main/docs/sims/purpose-classification-sorter

**Evidence of Mastery:** The learner assigns each of the nine items to one of three categories. An assignment is correct when it matches the "Correct category" column. Mastery is at least 7 of 9 on the first attempt.

**Misconceptions:** (1) Any full sentence is knowledge. (2) Numbers are always data, even when a subject, unit and time are attached.

**Instructional Rationale:** Classifying new examples shows whether the learner can apply the distinction between the levels rather than repeat the definitions.

**Content:**

| # | Statement shown | Correct category | Why (shown as feedback) |
|---|---|---|---|
| 1 | 17.5 | Data | A value with no subject, unit or time |
| 2 | 2026-11-03 | Data | A date with nothing saying what happened on it |
| 3 | jaguar | Data | A string that could name an animal, a car or a project |
| 4 | The team meeting is on 3 November at 10:00 | Information | Context says what the date refers to, but not what follows from it |
| 5 | The patient's temperature was 39.1 °C at 07:00 | Information | Value, unit, subject and time answer "what happened" |
| 6 | The export file holds 212 notes | Information | A count with a subject, but no explanation or action |
| 7 | Export before renaming folders, because the old tool breaks links when paths change | Knowledge | Links an action to a cause and a consequence |
| 8 | Reviews booked on Fridays get skipped, so book ours on Tuesdays | Knowledge | A pattern used to decide what to do |
| 9 | A fever that returns after the drug wears off suggests the infection is still active, so recheck in the evening | Knowledge | Connects a reading to an explanation and a next step |

**Provenance:** Illustrative examples written for this chapter. The sim labels them "illustrative".

**Rules:** Items are shuffled at the start of each round. An item is scored on its first attempt only. The score is the count of first attempts that match the correct category.

**Learner Activity:**

1. The learner reads one statement and chooses Data, Information or Knowledge.
2. The sim says whether the choice was correct and shows the reason.
3. After nine items, the sim shows the score and lists the items that were missed.
4. The learner can start a new round in a new order.

**Feedback:** One attempt per item. Correct: "Yes: " followed by the reason. Incorrect: "Not quite, this is " followed by the correct category and the reason. A running count "Correct: n of m" is shown.

**Starting State:** The first statement is shown with the three categories and the question "What can you do with this as it stands?"

**Chapter Anchors:** Data are symbols without context; information is data in context; knowledge is connected information used to explain, decide or act.
</details>

## Tacit and Explicit Knowledge

**Explicit knowledge** is knowledge that has been expressed in words, numbers, diagrams or code, so that someone else can read it without you in the room: a runbook, a recipe, a proof, a note titled "Why we export before renaming folders."

**Tacit knowledge** is knowledge you use but have not expressed, and sometimes cannot fully express: how to tell that a negotiation is going badly, or which of two reports "feels off." The philosopher Michael Polanyi put the idea memorably when he observed that people know more than they can tell. A note system can only hold what has been made explicit. Writing a note is often the act that moves a fragment of tacit knowledge into explicit form, and part of the fragment usually stays behind.

## The Knowledge Worker

A **knowledge worker** is someone whose main output depends on finding, interpreting, combining and creating knowledge. Peter Drucker popularized the term around 1959. Analysts, nurses, engineers, teachers, lawyers, students and writers all fit. What they share is that their work product is a judgment, a design or an explanation, and that the raw material for it arrives faster than it can be absorbed.

Consider Sam Rivera, a fictional solution architect who appears in later examples. In one week Sam attends nine meetings, reads two vendor proposals, answers a security questionnaire and drafts a design. Nothing Sam ships is a physical object. If Sam cannot recall why a database was rejected in March, the July design may adopt it by mistake. The cost of forgetting is rework, and the worker pays it personally.

## Personal Knowledge Management

**Personal knowledge management** (PKM) is the set of habits and tools an individual uses to collect, organize, connect and reuse what they learn. It is *personal* because one person decides what goes in, how it is arranged and when it is used. It is *management* because it takes deliberate, repeated effort.

PKM is easiest to see as a cycle:

1. **Capture** something worth keeping.
2. **Organize** it so it has a place or a set of connections.
3. **Connect** it to what you already have.
4. **Retrieve** it when a task calls for it.
5. **Use** it to make something, which produces new things to capture.

For Sam, a PKM habit might be as small as writing one note after each design meeting that records what was decided and why, and linking it to a note about the system concerned. That worked example already contains all five steps, and it takes a few minutes.

A close relative is **personal information management** (PIM), the handling of the information items a person keeps, such as email, files, calendar entries, contacts and bookmarks. PIM asks "where is the thing?" PKM asks "what do I understand, and how does it connect?" Filing a proposal in the right folder is PIM. Writing down that its pricing model will not work for your department, and linking that note to the budget note, is PKM. The two overlap, and many tools serve both.

## Information Overload and Mental Models

**Information overload** is the state in which more relevant-looking material arrives than a person can evaluate and use, so that decisions get slower or worse. Sam's inbox with 300 unread messages is a symptom. The problem is not only volume. It is that sorting what matters from what does not takes attention, and attention is the scarce resource. A note system helps only if capturing and finding cost less attention than they save.

A **mental model** is the simplified picture in your head of how something works, which you use to predict what will happen. "A thermostat switches heating on below a set temperature" is a mental model. Your mental model of your own notes matters too. If you believe every saved page can be found by searching, you will organize nothing, and you may be wrong about the pages whose key words you never typed.

## The Memex, the Extended Mind and the Second Brain

The wish for a machine that helps one person remember is older than the personal computer. In his 1945 essay "As We May Think," Vannevar Bush imagined the **Memex**, a desk that would store a person's books, records and letters and let them build "trails" of association between items. It was never built, but linked notes are recognizably descended from those trails.

In 1998 the philosophers Andy Clark and David Chalmers proposed the **extended mind** thesis: when a person relies on an external object reliably and directly enough, that object can be counted as part of the thinking process. Their example was a man with memory loss who consults a notebook the way others consult memory. The thesis is debated, and you do not have to accept it to benefit from notes.

**Second brain** is the popular name, spread largely by the writer Tiago Forte, for a personal collection of notes that you trust to remember things for you. It is a metaphor. A folder of files does not think, and a second brain that is never consulted is storage.

!!! mascot-warning "Collecting is not knowing"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Saving an article can feel like learning it, because the collection grows either way. Before you keep something, write one sentence in your own words saying why it matters; if you cannot, you have a bookmark, not knowledge.

## Notes and Note-Taking

A **note** is a small, self-contained record that a person writes or saves in order to use it again. It might be a line on paper, a page in an application or a Markdown file on disk. The note is the basic unit of everything that follows: in later chapters it becomes a vertex in a graph, a row in a database view and an input to an AI agent. Design choices about notes therefore spread into every other part of the system.

A useful note usually has four things:

- a **title** that says what it is about, so you can recognize it in a list
- a **body** with the content, in your own words where possible
- a **source**, if the content came from somewhere else
- **connections** to other notes, by links, tags or location

Compare two versions of the same note. The first reads, in full: "db issue, check w/ Ana." The second is titled "Reporting queries lock the orders table," and reads: "Nightly report takes a table lock at 02:00; order API times out. Source: incident review, 9 June. Related: Order API, Reporting job. Next step: ask Ana whether a read replica is budgeted." The first is data with a little context. The second can be understood by a colleague, found by searching for either system and connected to the decision that eventually follows.

The second version took about a minute longer to write. That trade, a little effort now against much less effort later, is the central economic question of note systems, and you will meet it again as *consistency versus speed of capture*.

#### Diagram: Note Anatomy Infographic

<iframe src="../../sims/note-anatomy-infographic/main.html" width="100%" height="504px"></iframe>

[Run Note Anatomy Infographic Fullscreen](../../sims/note-anatomy-infographic/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Note Anatomy Infographic</summary>
Type: infographic
**sim-id:** note-anatomy-infographic<br/>
**Library:** html<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain what each of the four parts of a note contributes to finding and understanding it later, by predicting what is lost when a part is removed.

**Prerequisites:** note, title, body, source, connection, retrieval of a note (section "Notes and Note-Taking").

**Evidence of Mastery:** For each of four removals, the learner picks the consequence before it is revealed. A pick is correct when it matches the table. Mastery is 3 of 4.

**Misconceptions:** A note's value is all in its body text.

**Instructional Rationale:** Predicting the effect of removing a part makes the learner state its purpose.

**Content:**

The sample note: Title "Reporting queries lock the orders table". Body "Nightly report takes a table lock at 02:00; order API times out." Source "Incident review, 9 June". Connections "Order API; Reporting job".

| Part removed | Correct consequence | Why (shown as feedback) |
|---|---|---|
| Title | You cannot recognize the note in a list of results | The title is what you scan |
| Body | You know a problem exists but not what happens | The body carries the content |
| Source | You cannot check the claim | The source lets you go back to the evidence |
| Connections | Looking at the Order API will not lead you here | Links are a route back to the note |

The learner chooses from the same four consequences for every removal.

**Provenance:** The sample note is from this chapter and is illustrative.

**Rules:** Removals are asked in table order. One attempt each.

**Learner Activity:**

1. The learner selects any part of the sample note to read what it does.
2. The sim removes one part; the learner picks the consequence.
3. The sim shows the result and restores the note.

**Feedback:** Correct: "Right: " plus the reason. Incorrect: the correct consequence plus the reason. Final count "Correct: n of 4".

**Starting State:** The complete sample note, with the question "Which part would you miss most?"

**Chapter Anchors:** A useful note usually has a title, a body, a source and connections.
</details>

**Note-taking** is the activity of producing notes. It serves two different purposes, and confusing them causes trouble. The first is *encoding*: the act of putting an idea into your own words helps you understand it, even if you never read the note again. The second is *storage*: keeping the idea where you can return to it. A lecture scribbled verbatim may store everything and encode little. A three-line summary written from memory may do the reverse.

For Sam, the difference shows up in meetings. Typing every sentence leaves no attention for thinking. Writing "rejected vendor B because data must stay in the EU" requires understanding the discussion and produces a note worth keeping. Later chapters cover methods for this, and tools that now transcribe meetings automatically, which handle storage and leave encoding to you.

## Capture

**Capture** is the moment of getting something into your system before it is lost. Capture can be typing a thought, clipping a web page, photographing a whiteboard or recording audio. Its design goal is low friction: if recording an idea takes longer than the idea will stay in your head, it will not be recorded.

Low friction has a price. The faster you capture, the less context you attach, and context is what turns data into information. A practical compromise is to capture fast into one holding place and add context soon afterward, while you still remember why it mattered. A worked sequence:

1. During a call, Sam types "EU residency kills vendor B?" into the holding place. It takes five seconds.
2. That afternoon, Sam expands it: who said it, which regulation was meant, what is still uncertain.
3. Sam links it to the vendor B note and the data-residency note.

!!! mascot-tip "The one-clue rule"
    ![Zettel holding up a glowing lightbulb](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When you capture in a hurry, add one clue your future self could search for, such as a person, project or date. Five extra seconds now beats twenty minutes of wondering what "the thing" was.

## Retrieval

**Retrieval** is getting stored material back when you need it. It is the test of every other choice. A note that cannot be retrieved has the same value as a note that was never written, and it has cost you time.

People retrieve notes by several routes:

- **Searching** for words that appear in the note.
- **Browsing** a location, such as a folder or a list.
- **Following a connection**, such as a link from a related note or a shared tag.
- **Recognizing** it in a view of recent or related items.

Each route asks something different of you at capture time. Search needs the note to contain the words you will later think of. Browsing needs a location you will guess correctly. Following a connection needs you to have made the connection. Suppose Sam wants the vendor B decision six months later and has forgotten the vendor's name. Searching the name fails. Opening the data-residency note and following its links succeeds, because Sam recorded that relationship when it was fresh.

A small study of seven researchers who use the Obsidian note tool reported that how a person plans to retrieve knowledge shapes how they build and maintain their notes. The study is small and its limits matter, and [Chapter 17](../17-study-methods-retrieval/index.md) examines it closely. Treat the finding as a good question to ask yourself: *when I need this again, what will I remember about it?*

#### Diagram: Capture to Retrieval Flow

The diagram below follows one idea from capture to use, so you can see where each decision is made.

<iframe src="../../sims/capture-to-retrieval-flow/main.html" width="100%" height="664px"></iframe>

[Run Capture to Retrieval Flow Fullscreen](../../sims/capture-to-retrieval-flow/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Capture to Retrieval Flow</summary>
Type: workflow
**sim-id:** capture-to-retrieval-flow<br/>
**Library:** Mermaid<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine the path of one note from capture to use and identify which earlier step caused a given retrieval failure, for three failures.

**Prerequisites:** capture, organize, connect, retrieve, use (sections "Personal Knowledge Management" and "Retrieval").

**Evidence of Mastery:** For each failure, the learner selects the step that caused it. Correct answers are in the table. Mastery is 3 of 3.

**Misconceptions:** A retrieval failure is caused at the moment of searching.

**Instructional Rationale:** Tracing a failure back to its cause requires breaking the cycle into parts and relating them.

**Content:**

Steps and the text revealed for each:

| Step | Text revealed |
|---|---|
| Capture | Get it down before it is lost |
| Organize | Give it a place or a label |
| Connect | Link it to related notes |
| Retrieve | Search, browse or follow links |
| Use | Make something, which creates new material |

The order is Capture, Organize, Connect, Retrieve, Use, then back to Capture.

| Failure | Causing step | Why |
|---|---|---|
| The idea from the hallway chat is nowhere | Capture | It was never recorded |
| A search for the vendor name finds nothing, and no related note points to it | Connect | No link led to it from what you did remember |
| The note sits among 400 unsorted files with a title of "untitled 31" | Organize | It has no usable place or label |

**Provenance:** From the chapter; failures are illustrative.

**Rules:** One attempt per failure.

**Learner Activity:**

1. The learner selects each step to read what it does.
2. The learner reads a failure and selects the step that caused it.
3. The sim highlights the causing step and explains.

**Feedback:** Correct: "Yes, " plus the reason. Incorrect: names the causing step and the reason.

**Starting State:** The five-step cycle with the question "Where do lost notes get lost?"

**Chapter Anchors:** The cycle has five steps: capture, organize, connect, retrieve, use.
</details>

## The Personal Knowledge Base

A **personal knowledge base** is the organized collection of notes and references that one person builds and maintains for their own use. It is where PKM happens. It differs from a pile of files because it is meant to be queried and extended: new notes are connected to old ones, and old ones are revised as understanding changes.

A personal knowledge base can be a paper card box, a set of documents, or a linked-note vault in a modern tool. To decide whether what you have qualifies, ask three questions:

| Question | A pile of files | A personal knowledge base |
|---|---|---|
| Can you find something you half remember? | Only by luck or a good search word | By several routes |
| Does adding an item connect it to older ones? | Rarely | Usually |
| Do you revise old items? | Almost never | When you learn more |

People keep one for reasons that map directly onto the problems above: to reduce what they must hold in memory, to avoid solving the same problem twice, to see connections across projects and to keep knowledge when a job or tool changes. Whether the effort pays off for a given person is an empirical question, and the evidence is thinner than the enthusiasm. This book flags that wherever it matters.

Imagine asking, “What did I promise Maria the last time we met?” You might remember that the promise is in an email with the subject *Friday*. A **personal agent**, an AI system that works on your behalf, can follow a link from Maria’s note to that message even if the subject gives nothing away. In [Chapter 12](../12-llms-agents-mcp/index.md#personal-agents-and-the-pkg) you’ll see how the links you make today help an agent prepare for tomorrow’s meeting.

## Key Takeaways

- Data are symbols, information is data in context, and knowledge is connected information that supports explanation and action.
- Explicit knowledge is written or drawn; tacit knowledge is used but not fully expressed.
- Knowledge workers depend on PKM to reuse what they learn; PIM handles the items, while PKM handles the understanding.
- Information overload is a shortage of attention, not only an excess of material.
- The Memex, the extended mind and the second brain are three ways of picturing memory outside the head.
- Capture should be cheap, but retrieval is the test, so record the clues you will search with later.
- A personal knowledge base is a collection built to be queried, connected and revised.

!!! mascot-celebration "A first link made"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now tell data, information and knowledge apart, and you can trace a lost note back to the step that lost it. Hoot-hoot, that's a keeper!

[See Annotated References](./references.md)

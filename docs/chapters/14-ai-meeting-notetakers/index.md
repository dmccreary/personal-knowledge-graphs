---
title: "AI Meeting Notetakers"
description: "How AI meeting notetakers turn speech into transcripts, summaries, action items, decisions and briefs, how to verify them and how to handle consent"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 17:00:09"
version: 1.11
---

# AI Meeting Notetakers

## Summary

This chapter covers how an AI meeting notetaker produces a transcript, a summary, action items, follow-up drafts and pre-meeting briefs, including bot-free capture. It also covers checking a summary against its transcript and recording consent. After it, students can turn a transcript into notes and judge whether a summary can be trusted.

## Concepts Covered

This chapter covers the following 10 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Meeting Transcription | 15 |
| AI Meeting Notetaker | 4 |
| Meeting Transcript | 10 |
| Action Item Extraction | 2 |
| Meeting Summary | 5 |
| Follow-Up Draft | 1 |
| Meeting Brief | 1 |
| Bot-Free Capture | 1 |
| Summary Verification | 2 |
| Recording Consent | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 11: Security, Privacy and Ownership of Personal Knowledge](../11-security-privacy-ownership/index.md)
- [Chapter 12: Language Models, AI Assistants, Agents and MCP](../12-llms-agents-mcp/index.md)
- [Chapter 13: Agent Access, the LLM Wiki and Agent Memory](../13-agent-access-llm-wiki/index.md)

---

!!! mascot-welcome "Who was taking notes?"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and who agreed to be recorded? Meetings used to evaporate by lunchtime; now they can arrive in your graph before you have found your coffee. By the end of this chapter you will turn a transcript into useful notes and decide how far to trust a summary.

An **AI meeting notetaker** is a tool that records or listens to a meeting, converts the speech to text and uses a language model to produce notes from it. Products differ in how they capture audio and what they produce. Examples current in late 2026 include Granola, Tana's meeting product and Notion's Notetaker, released on December 1, 2026. This book treats them as products to use and judge, not systems to build.

## Meeting Transcription and the Transcript

**Meeting transcription** is the process of turning a meeting's speech into written text, usually with a label for each speaker. It is automatic, fast and imperfect. Errors cluster in predictable places: names, acronyms, product names, numbers, overlapping speech and speakers far from a microphone. "We can't ship Friday" heard as "we can ship Friday" is one short word and an opposite meaning.

The **meeting transcript** is the resulting text, and it is the record from which every other output is made. It is also only a record of the *speech*: it does not include the slide someone pointed at, the tone of an objection or the decision made in the corridor afterward. Keep the transcript, or at least the parts that support decisions, for as long as policy allows, because without it a summary cannot be checked.

A short transcript, which the rest of this chapter uses:

```text
[00:01] Sam:  The nightly report locked the orders table again.
[00:02] Ana:  Could we run it on a read replica?
[00:03] Priya: Budget allows one replica this quarter.
[00:04] Sam:  Then let's do the replica. Ana, can you set it up by the 19th?
[00:05] Ana:  I can have it by the 19th.
[00:06] Priya: Do we also move the finance export there? I'm not sure.
[00:07] Sam:  Leave that open. I'll send the finance team a note.
```

## The Outputs

From one transcript, notetakers produce several kinds of output. Each answers a different question, which is why they are listed separately.

A **meeting summary** is a shorter account of what was discussed. A *narrative* summary reads as prose; a *structured* summary writes into typed records, such as a Decision or a Person. **Action item extraction** is identifying the tasks someone agreed to, with an owner and a due date where the meeting states them. **Decisions** are choices the meeting made, and **open questions** are matters raised and left unresolved. From the transcript above:

| Output | Content |
|---|---|
| Narrative summary | The nightly report locked the orders table again. The group agreed to run it on a read replica, within this quarter's budget. |
| Decisions | Run the nightly report on a read replica. |
| Action items | Ana: set up the replica, due the 19th. Sam: send the finance team a note, no date stated. |
| Open questions | Should the finance export also move to the replica? |

Note "no date stated." A tool that supplies a plausible date has invented one.

A **follow-up draft** is a message to attendees prepared from the meeting. It is a draft; a person should read it before it is sent, since it speaks in that person's name. A **meeting brief** prepares the *next* meeting by gathering earlier notes, open actions and context about attendees and topics. A searchable **archive** of past meetings serves both people and AI agents as context.

## Bot-Free Capture

Some notetakers join a call as a visible participant, often called a bot. **Bot-free capture** records from a participant's own device, using its audio, so that nothing extra appears in the attendee list. Granola describes working this way, and Tana's homepage says no bot joins the call. Bot-free capture is less intrusive and, for the same reason, less visible: other people may have no cue that they are being recorded. The obligation to tell them does not go away when the cue does.

!!! mascot-warning "No bot does not mean no notice"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    When capture is invisible, the other attendees cannot object to what they cannot see. Say at the start that you are recording and what will be done with it, and stop if someone declines.

## Recording Consent

**Recording consent** is the agreement of participants to being recorded and, ideally, to what happens next. Laws differ: some places require only one participant's consent and others require everyone's, and calls can cross borders. This book gives no legal advice. A workable practice goes further than the minimum:

1. Announce recording and transcription before they start, and again if someone joins late.
2. Say where the text goes, including any outside service that processes it.
3. Offer a real alternative, such as not recording or pausing for a sensitive item.
4. Set how long audio and transcripts are kept and who can read them.
5. Do not record meetings where the content should not exist in writing, such as some personnel or legal discussions.

An employer policy should answer the same five points, so that individuals do not have to decide them each time.

## Connecting Meetings to the Graph

A summary that sits alone in a meetings folder is nearly as lost as an unrecorded meeting. File the outputs as linked notes. The decision becomes a note that links to the meeting, the people and the system; each action item names its owner as a link; the open question links to the finance export.

```markdown
---
type: decision
status: accepted
date: 2026-12-08
owner: "[[Sam Rivera]]"
meeting: "[[2026-12-08 Incident follow-up]]"
affects: "[[Order API]]"
---
Run the nightly report on a [[Read replica]].
Source: transcript 00:02 to 00:05.
```

The last line records where in the transcript the decision appears. It takes seconds and makes later checking easy. [Chapter 15](../15-decision-records/index.md) develops the decision record.

## Summary Verification

**Summary verification** is checking a generated summary against its transcript before relying on it. Read with four faults in mind:

| Fault | Meaning | Example against the transcript above |
|---|---|---|
| Missing item | Something said is absent | The open question about the finance export is dropped |
| Invented item | Something not said appears | "Sam will send the note by Friday" |
| Wrong attribution | Right content, wrong person | "Priya will set up the replica" |
| Changed certainty | A maybe becomes a yes | "The finance export will also move" |

A quick method: for each decision and action item, find the line that supports it; then skim the transcript for commitments and questions that no item covers. The first pass finds inventions, the second finds omissions.

#### Diagram: Meeting Summary Verifier

<iframe src="../../sims/meeting-summary-verifier/main.html" width="100%" height="850px"></iframe>

[Run Meeting Summary Verifier Fullscreen](../../sims/meeting-summary-verifier/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Meeting Summary Verifier</summary>
Type: microsim
**sim-id:** meeting-summary-verifier<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** critique<br/>
**Learning Objective:** The learner will critique six statements in a generated summary against the transcript, labeling each as supported or by its fault, and find one omission.

**Prerequisites:** transcript, summary, decision, action item, open question, the four faults (sections above).

**Evidence of Mastery:** The learner labels six statements and selects the transcript line that the summary omits. Mastery is 5 of 6 labels plus the omission.

**Misconceptions:** (1) A well-written summary is an accurate one. (2) Checking each summary line is enough to find omissions.

**Instructional Rationale:** Judging statements against evidence, then searching for what is absent, is the review the chapter describes.

**Content:**

Transcript: the seven timestamped lines in "Meeting Transcription and the Transcript".

| # | Summary statement | Correct label | Why (shown as feedback) |
|---|---|---|---|
| 1 | The report locked the orders table again | Supported | Line 00:01 |
| 2 | The group decided to run the report on a read replica | Supported | Lines 00:02 to 00:04 |
| 3 | Priya will set up the replica | Wrong attribution | Ana accepted the task at 00:05 |
| 4 | The replica is due on the 19th | Supported | Lines 00:04 and 00:05 |
| 5 | Sam will send finance a note by Friday | Invented item | No date was given at 00:07 |
| 6 | The finance export will move to the replica | Changed certainty | Priya was unsure and it was left open |

Omitted: the budget limit of one replica this quarter, line 00:03.

Label choices: Supported, Invented item, Wrong attribution, Changed certainty. A summary statement with an added detail counts as an invented item.

**Provenance:** Synthetic transcript and summary; labeled "illustrative".

**Rules:** One attempt per statement. The omission question follows the sixth label and allows two attempts.

**Learner Activity:**

1. The learner reads a statement and selects its supporting lines.
2. The learner labels the statement.
3. The learner selects the transcript line that no statement covers.

**Feedback:** Correct or incorrect with the reason. Final score "n of 6, omission found or missed".

**Starting State:** The transcript and first statement, with "Where does it say that?"

**Chapter Anchors:** Four faults: missing, invented, wrong attribution, changed certainty.
</details>

## Key Takeaways

- A notetaker produces a transcript and, from it, summaries, decisions, action items, open questions, drafts and briefs.
- The transcript is the evidence; keep enough of it to check the rest.
- Never let a tool supply owners or dates that the meeting did not state.
- Announce recording, say where the text goes and offer an alternative.
- File outputs as linked notes, and verify for both inventions and omissions.

!!! mascot-celebration "Minutes well spent"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now turn a transcript into linked decisions and actions, and catch a summary that made something up. No invented Fridays get past you.

[See Annotated References](./references.md)

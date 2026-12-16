# Quiz: Agent Access, the LLM Wiki and Agent Memory

Test your understanding of agent access, the LLM wiki and agent memory with these review questions.

---

#### 1. In the LLM Wiki pattern, what is a raw source?

<div class="upper-alpha" markdown>
1. A page the model writes to summarize a set of articles
2. An original document the agent reads and never changes
3. A file that lists every page with a line about each one
4. A file that records in date order what was changed
</div>

??? question "Show Answer"
    The correct answer is **B**. A raw source is an original article, paper or transcript that stays immutable, so any claim in the wiki can be checked against what actually arrived. Option A describes a wiki page. Option C describes the index file. Option D describes the log file, which tracks ingests and changes.

    **Concept Tested:** Raw Source

    **See:** [The LLM Wiki](index.md#the-llm-wiki)

---

#### 2. Which operation checks an LLM wiki for contradictions and orphan pages?

<div class="upper-alpha" markdown>
1. Lint
2. Ingest
3. Query
4. Export
</div>

??? question "Show Answer"
    The correct answer is **A**. A lint operation is a health check looking for contradictions, stale claims, orphan pages and missing links. Ingest (B) takes a new raw source, writes a summary and updates affected pages. A query (C) answers a question from the wiki. Export (D) is not one of the three operations in the pattern.

    **Concept Tested:** Lint Operation

    **See:** [The LLM Wiki](index.md#the-llm-wiki)

---

#### 3. Why is a subtle rewrite the worst kind of edit corruption?

<div class="upper-alpha" markdown>
1. It always stops the frontmatter from being parsed
2. It removes every block identifier in the whole vault
3. It prevents version control from keeping old states
4. Nothing looks broken, so the change may go unnoticed
</div>

??? question "Show Answer"
    The correct answer is **D**. Truncation or broken frontmatter is visible or can be checked mechanically, but content rewritten to say something slightly different looks perfectly normal. It does not necessarily break frontmatter (A) or block identifiers (B), and version control still keeps earlier states (C), which is why reviewing comparisons matters.

    **Concept Tested:** Edit Corruption

    **See:** [Edit Corruption](index.md#edit-corruption)

---

#### 4. Why should a machine-written summary keep a link to its source and be marked as such?

<div class="upper-alpha" markdown>
1. The mark lets the model avoid leaving anything out
2. The link allows the tool to delete the original safely
3. Readers can check it and not mistake it for your own note
4. The mark turns the summary into a permanent raw source
</div>

??? question "Show Answer"
    The correct answer is **C**. A summary always selects, and what it leaves out is invisible. A source link allows checking, and the machine-written mark warns later readers or agents not to treat it as your considered note. Marking does not stop omissions (A), justify deleting originals (B) or make a summary a raw source (D).

    **Concept Tested:** Automatic Summarization

    **See:** [Summarization, Link Suggestions and Portable Skills](index.md#summarization-link-suggestions-and-portable-skills)

---

#### 5. Why can a review step fail to protect you even when a person approves every change?

<div class="upper-alpha" markdown>
1. Approval only happens after the change has taken effect
2. Many small approvals in a row turn into reflex clicks
3. Reviewers may see changes but are not allowed to refuse
4. Approval removes the need to keep any earlier versions
</div>

??? question "Show Answer"
    The correct answer is **B**. Human in the loop only protects if the review is practical; forty small approvals become forty reflex clicks. By definition the person reviews before a step takes effect (A) and can decline (C). Version history is still needed (D). Put the human where errors are costly and hard to reverse.

    **Concept Tested:** Human in the Loop

    **See:** [Human in the Loop](index.md#human-in-the-loop)

---

#### 6. Two personal agents read the same contact note. One proposes a phone update and the other a title change. Which policy preserves both changes?

<div class="upper-alpha" markdown>

1. Let both agents save their copies in order of arrival
2. Have one writer replace the note with each submitted copy in turn
3. Give both agents append access to add complete copies of the contact
4. Have one writer check and apply each field change to the latest note
</div>

??? question "Show Answer"
    The correct answer is **D**. The second field change starts from a note that already contains the first. Saving whole copies can erase the first update even when a single writer saves them in order. Appending copies leaves several competing records for one person.

    **Concept Tested:** Single-Writer Pattern

    **See:** [Many Readers, One Writer](index.md#many-readers-one-writer)

---

#### 7. You want an agent only to answer questions from your meeting notes. What access should you start with?

<div class="upper-alpha" markdown>
1. Append access to every folder in the whole vault
2. Edit access, with a commit taken after each run
3. Read-only access limited to the meeting notes
4. Restructure access, so it can tidy what it reads
</div>

??? question "Show Answer"
    The correct answer is **C**. Answering questions needs only search and read, so start read-only and limit it to the folders the task needs, where the worst outcomes are disclosure and wrong answers. Append access (A) and edit access (B) add writing the task does not require. Restructure access (D) risks broken links across many notes.

    **Concept Tested:** Read-Only Access

    **See:** [Designing Safe Access](index.md#designing-safe-access)

---

#### 8. A memory overwrites a system's owner whenever ownership changes. Which question is it now likely to answer wrongly?

<div class="upper-alpha" markdown>
1. Who owned the system when the June incident happened?
2. Who owns the system at the present time?
3. What is the name of the system concerned?
4. Which person was recorded in the latest update?
</div>

??? question "Show Answer"
    The correct answer is **A**. Overwriting keeps only the newest value, so the earlier owner is lost and a question about the past gets today's answer. A temporal knowledge graph gives each link a period of validity to prevent this. The current owner (B), the system name (C) and the latest update (D) all survive an overwrite.

    **Concept Tested:** Temporal Knowledge Graph

    **See:** [Agent Memory and Temporal Knowledge Graphs](index.md#agent-memory-and-temporal-knowledge-graphs)

---

#### 9. A service proposes dozens of links between your notes. Which rule should decide what you accept?

<div class="upper-alpha" markdown>
1. Accept all links, since denser graphs answer more
2. Accept links wherever two embeddings are at all close
3. Accept none, since links must be typed by hand
4. Accept only links you can explain in a sentence
</div>

??? question "Show Answer"
    The correct answer is **D**. Link suggestions suit automation because each acceptance is a small, checkable act, and the test is whether you can say why the notes connect. A graph where everything links to everything answers nothing (A). Embedding closeness is only similarity (B). The chapter supports using suggestions, so C is too strict.

    **Concept Tested:** Link Suggestion

    **See:** [Summarization, Link Suggestions and Portable Skills](index.md#summarization-link-suggestions-and-portable-skills)

---

#### 10. A person lets the model write every page of a wiki and then cannot explain its main ideas. What best accounts for this?

<div class="upper-alpha" markdown>
1. The raw sources were changed during each ingest run
2. The lint operation removed the pages that held the ideas
3. The learning that comes from writing was largely absent
4. The index file hid the pages from the person reading
</div>

??? question "Show Answer"
    The correct answer is **C**. In the LLM-maintained pattern the model does the writing and linking, so knowledge is stored but less of it ends up in the person's head. Raw sources are never changed (A). Lint is a health check, not a mass removal (B). An index helps locate pages (D). Write the important pages yourself.

    **Concept Tested:** LLM Wiki

    **See:** [The LLM Wiki](index.md#the-llm-wiki)

---

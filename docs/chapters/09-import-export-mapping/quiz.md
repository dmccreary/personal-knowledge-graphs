# Quiz: Importing, Exporting and Mapping Notes

Test your understanding of importing, exporting and mapping notes with these review questions.

---

#### 1. What is a flat file?

<div class="upper-alpha" markdown>
1. A file of properties placed at the top of a note
2. A file that stores a hand-arranged set of cards
3. A file of records with no internal links or nesting
4. A file holding nested objects in braces and brackets
</div>

??? question "Show Answer"
    The correct answer is **C**. A flat file holds records with no internal links or nesting, typically one record per line, and almost every tool can read or write one. CSV is the most common example. Option A describes frontmatter. Option B describes a canvas file. Option D describes JSON, which supports nesting.

    **Concept Tested:** Flat File

    **See:** [Flat Files and CSV](index.md#flat-files-and-csv)

---

#### 2. What does ETL stand for?

<div class="upper-alpha" markdown>
1. Extract, transform, load
2. Export, translate, link
3. Edit, tag, list
4. Enter, test, launch
</div>

??? question "Show Answer"
    The correct answer is **A**. ETL names the three stages of moving data: extract it from the source, transform its shape and load it into the target. For a vault this means reading files, parsing frontmatter and links, then creating vertices and edges. The other expansions (B, C and D) are not stages the chapter defines.

    **Concept Tested:** ETL

    **See:** [Batch Conversion and Data Pipelines](index.md#batch-conversion-and-data-pipelines)

---

#### 3. Why is a link that resolves to the wrong note worse than a broken link?

<div class="upper-alpha" markdown>
1. It makes the tool delete the intended target note
2. Nothing reports it, so the error can go unnoticed
3. It stops all other backlinks from being computed
4. It changes a typed link into a placeholder vertex
</div>

??? question "Show Answer"
    The correct answer is **B**. Link integrity means a link points to something that exists and is what the author meant. A broken link can be listed because its target is missing, but a wrong target looks perfectly valid. It does not delete notes (A), stop backlinks (C) or create placeholders (D). Open a sample of links by hand.

    **Concept Tested:** Link Integrity

    **See:** [Link Integrity and Broken Links](index.md#link-integrity-and-broken-links)

---

#### 4. What is the difference between entity resolution and duplicate detection?

<div class="upper-alpha" markdown>
1. Resolution changes file formats, while detection renames notes
2. Resolution needs no clues, while detection needs identifiers
3. Detection merges records automatically without any review
4. Detection is the narrower task of finding records to merge
</div>

??? question "Show Answer"
    The correct answer is **D**. Entity resolution decides which records or mentions refer to the same real-world entity, and duplicate detection is the narrower task of finding records that should be merged. Format conversion (A) is neither. Resolution relies on clues such as shared identifiers (B). The chapter says a person should confirm merges (C).

    **Concept Tested:** Entity Resolution

    **See:** [Entity Resolution and Duplicate Detection](index.md#entity-resolution-and-duplicate-detection)

---

#### 5. Why is a round trip such a revealing test of a move between tools?

<div class="upper-alpha" markdown>
1. It converts each file twice, which repairs any damage
2. It checks only the note count, which is quick to verify
3. Every loss shows up as a difference from the original
4. It proves that the second tool is better than the first
</div>

??? question "Show Answer"
    The correct answer is **C**. A round trip exports from system A, imports into B, exports back and compares, so lost links, aliases or edge properties become visible differences. Converting twice does not repair anything (A). Checking only the note count (B) can pass while links vanish. The test measures loss, not which tool is better (D).

    **Concept Tested:** Round Trip

    **See:** [Round Trips](index.md#round-trips)

---

#### 6. In a `nodes.csv` file, how should you record the person name "Rivera, Sam"?

<div class="upper-alpha" markdown>
1. Put the whole value in quotation marks
2. Split the name across two separate rows
3. Replace the comma with a line break
4. Put the name in square double brackets
</div>

??? question "Show Answer"
    The correct answer is **A**. In CSV the comma separates columns, so a value containing one must be quoted, or it will be read as two fields. Splitting across rows (B) or adding a line break (C) would corrupt the record. Double brackets (D) are wiki link syntax and do not protect a comma in a CSV file.

    **Concept Tested:** CSV

    **See:** [Flat Files and CSV](index.md#flat-files-and-csv)

---

#### 7. You are about to run a script that edits a thousand notes. What should you do first?

<div class="upper-alpha" markdown>
1. Run it on the original vault outside working hours
2. Delete unresolved links so the script runs cleanly
3. Run it twice so that the second pass fixes errors
4. Work on a copy and check a sample of ten notes
</div>

??? question "Show Answer"
    The correct answer is **D**. Batch conversion applies one change to every file, so a bug damages every note. Copy the vault or commit it, convert a small sample and read the results before running the rest. Running on the original (A) risks everything. Unresolved links may be deliberate (B). A second run repeats mistakes rather than fixing them (C).

    **Concept Tested:** Batch Conversion

    **See:** [Batch Conversion and Data Pipelines](index.md#batch-conversion-and-data-pipelines)

---

#### 8. Before writing a script to move vendor notes into a graph, what does the chapter advise you to produce?

<div class="upper-alpha" markdown>
1. A formal ontology with rules that infer new relationships
2. A table saying where each field goes and how it changes
3. A list of the features offered by each candidate tool
4. A graph view screenshot of the notes before the move
</div>

??? question "Show Answer"
    The correct answer is **B**. Data mapping states field by field where each source value goes and how it is changed, and writing it as a table first makes it the specification where disagreements surface cheaply. An ontology (A) is far heavier than needed. A feature list (C) or a screenshot (D) does not say what the script must do.

    **Concept Tested:** Data Mapping

    **See:** [Data Mapping and Schema Mapping](index.md#data-mapping-and-schema-mapping)

---

#### 9. A nightly load creates 120 new vertices again on its second run. What is the most likely cause?

<div class="upper-alpha" markdown>
1. The export step skipped the archived decision records
2. The mapping table lowercased every value of the status field
3. The load step creates items where it needed to match them
4. The notes contain wiki links that point to missing targets
</div>

??? question "Show Answer"
    The correct answer is **C**. A second run should change nothing. Creating everything again means the load uses plain creation where matching, such as `MERGE`, was needed. Skipped archived records (A) would lead to too few items. Lowercasing statuses (B) does not add vertices. Unresolved links (D) become placeholders but would not duplicate all 120 decisions.

    **Concept Tested:** Data Pipeline

    **See:** [Worked Example: One Integration, End to End](index.md#worked-example-one-integration-end-to-end)

---

#### 10. After a move, note counts match but 38 links and all aliases are gone. What does this show?

<div class="upper-alpha" markdown>
1. The export was complete and the importer only reordered it
2. Matching note counts alone cannot confirm a complete move
3. The second tool stored each alias as a separate new note
4. The lost items were deliberate placeholders in the source
</div>

??? question "Show Answer"
    The correct answer is **B**. Every note arrived, yet knowledge in links and aliases did not, so a careless check would pass. Missing items are losses, not reordering (A). Aliases stored as new notes would raise the note count (C). Placeholders (D) are links to missing notes and do not explain vanished aliases. Compare several measures.

    **Concept Tested:** Data Export

    **See:** [Round Trips](index.md#round-trips)

---

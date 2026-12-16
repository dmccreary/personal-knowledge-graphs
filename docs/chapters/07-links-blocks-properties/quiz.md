# Quiz: Links, Blocks, Properties and Canvases

Test your understanding of links, blocks, properties and canvases with these review questions.

---

#### 1. What is transclusion?

<div class="upper-alpha" markdown>
1. Copying a paragraph into a second note so both can be edited
2. Displaying one note's content inside another by reference
3. Giving a note another name by which it can be linked
4. Showing many notes as rows filtered by their fields
</div>

??? question "Show Answer"
    The correct answer is **B**. Transclusion displays a note or block inside another without copying it, so editing the source updates every place that shows it. Option A is a plain copy, which drifts apart from the original. Option C describes an alias. Option D describes a database view, which presents notes as records.

    **Concept Tested:** Transclusion

    **See:** [Blocks, Block References and Transclusion](index.md#blocks-block-references-and-transclusion)

---

#### 2. What is a canvas?

<div class="upper-alpha" markdown>
1. A picture that the tool lays out automatically from your links
2. A folder of notes that a tool treats as one single graph
3. A saved question whose results are shown inside a note
4. A surface where you place cards and draw connections by hand
</div>

??? question "Show Answer"
    The correct answer is **D**. A canvas is a two-dimensional surface that you arrange yourself, so position carries meaning because you chose it. Option A describes a graph view, whose layout is computed for you. Option B describes a vault. Option C describes a query block, which displays results next to prose.

    **Concept Tested:** Canvas

    **See:** [Canvases](index.md#canvases)

---

#### 3. Why might a backlink list be lost when notes move to another tool?

<div class="upper-alpha" markdown>
1. It is computed by the software and not stored in any file
2. It is saved in a closed and unreadable format inside each of the target notes
3. It points only at headings, which other tools ignore
4. It is deleted whenever a note is given a new alias
</div>

??? question "Show Answer"
    The correct answer is **A**. A bidirectional link is written once, as directed text in one note, and the tool indexes all notes to show the reverse side. The `[[link]]` travels in the text, but the backlink list exists in no file, so the new tool must rebuild it. Options B, C and D describe storage or behavior the chapter never claims.

    **Concept Tested:** Bidirectional Link

    **See:** [Bidirectional Links](index.md#bidirectional-links)

---

#### 4. What does a block-based graph add over a graph of pages?

<div class="upper-alpha" markdown>
1. Whole pages can be arranged into nested folders that each have exactly one parent
2. Links can cross freely from one vault into another vault
3. Blocks can themselves be referenced and queried as vertices
4. Edits to one block can no longer affect any other place
</div>

??? question "Show Answer"
    The correct answer is **C**. In a block-based graph, every bullet or block has its own identity and can be a vertex, so a question can return the relevant sentences instead of whole pages. Folder parents (A) are a hierarchy. Links generally do not cross vaults (B). Option D is backwards: one wrong edit affects every place that refers to the block.

    **Concept Tested:** Block-Based Graph

    **See:** [Block-Based Graphs](index.md#block-based-graphs)

---

#### 5. How does a typed object differ from a note that is merely tagged `#person`?

<div class="upper-alpha" markdown>
1. The type keeps the whole note fully portable to every other editor you may use
2. The type defines the expected fields and shows empty ones
3. The type removes the need to link the note to others
4. The type stores the note as plain text in a local folder
</div>

??? question "Show Answer"
    The correct answer is **B**. With typed objects the rule lives in the tool: choosing Person brings the person fields, and a missing one appears as an empty slot. A tag relies on convention. Portability (A) is usually weaker for type definitions. Types do not replace links (C), and they say nothing about local plain-text storage (D).

    **Concept Tested:** Type

    **See:** [Types and Object-Based Notes](index.md#types-and-object-based-notes)

---

#### 6. You want `[[Order API]]` to appear in a sentence as "the orders service". What should you write?

<div class="upper-alpha" markdown>
1. `[[Order API#the orders service]]`
2. `![[Order API^the orders service]]`
3. `[[the orders service]] [[Order API]]`
4. `[[Order API|the orders service]]`
</div>

??? question "Show Answer"
    The correct answer is **D**. A vertical bar gives the link different display text while it still points at the same note. The hash form (A) points at a heading inside the note. A leading exclamation mark (B) asks for transclusion. Writing two links (C) shows both names and may create a near duplicate note.

    **Concept Tested:** Wiki Link

    **See:** [Wiki Links and Aliases](index.md#wiki-links-and-aliases)

---

#### 7. One rule appears in three documents and must stay identical when it changes. What should you do?

<div class="upper-alpha" markdown>
1. Paste a copy into each document and search when it changes
2. Draw arrows from the three documents to the rule on a canvas
3. Write it in one block and transclude it where it is needed
4. Give each of the three documents an alias naming the rule
</div>

??? question "Show Answer"
    The correct answer is **C**. Transclusion shows the source block by reference, so one edit updates every place. Three copies (A) require three edits and one is usually missed. Canvas arrows (B) do not display or synchronize text. Aliases (D) are alternative names for notes. The cost is portability, since some tools show only the link syntax.

    **Concept Tested:** Block Reference

    **See:** [Blocks, Block References and Transclusion](index.md#blocks-block-references-and-transclusion)

---

#### 8. A view filters on `status = accepted`, but one accepted decision is missing. What should you check first?

<div class="upper-alpha" markdown>
1. Whether its status value is spelled or capitalized differently
2. Whether the view holds its own copy of that note's data
3. Whether the note has been added to the view's list by hand
4. Whether the note contains a transclusion of another decision
</div>

??? question "Show Answer"
    The correct answer is **A**. Views select notes by property values, so `Accepted` may silently drop out, depending on the tool. A view stores the question, not a copy of the data (B). Matching notes appear without being added by hand (C). Transclusion (D) has no bearing on a status filter. Templates and controlled vocabularies prevent this.

    **Concept Tested:** Database View

    **See:** [Property Fields and Database Views](index.md#property-fields-and-database-views)

---

#### 9. An arrow on your canvas says one system affects another, and you will want to query it. What should you do?

<div class="upper-alpha" markdown>
1. Move the two cards closer together on the canvas
2. Also record it in a note as a link or property
3. Give the arrow a longer and more detailed label
4. Convert the canvas into a freeform whiteboard
</div>

??? question "Show Answer"
    The correct answer is **B**. A relationship drawn on a canvas is stored in the canvas file, so a query over the notes will not find it. Writing it into a note makes it queryable and more durable. Moving cards (A), lengthening the label (C) or switching canvas style (D) all leave the fact recorded only in the canvas.

    **Concept Tested:** JSON Canvas

    **See:** [Canvases](index.md#canvases)

---

#### 10. Your work notes and study notes sit in two vaults, and you cannot link a shared idea between them. Why?

<div class="upper-alpha" markdown>
1. Links generally do not cross the boundary of a vault
2. Vaults store links only as backlinks computed later
3. Each vault requires a different query block syntax
4. Aliases in one vault override the titles in another
</div>

??? question "Show Answer"
    The correct answer is **A**. A vault is treated as one graph, and links, search and backlinks operate within it, so two vaults are two graphs with no edges between them. The chapter suggests separating only when access or ownership differs. Options B, C and D describe effects that would not explain a missing cross-vault link.

    **Concept Tested:** Vault

    **See:** [Vaults and Workspaces](index.md#vaults-and-workspaces)

---

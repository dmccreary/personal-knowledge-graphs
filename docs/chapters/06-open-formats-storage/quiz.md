# Quiz: Open Formats and Local-First Storage

Test your understanding of open file formats and local-first storage with these review questions.

---

#### 1. What is plain text?

<div class="upper-alpha" markdown>
1. A file whose layout only one vendor's program can read
2. A block of metadata placed at the very top of a note
3. A file of characters with no hidden application formatting
4. A record of the earlier states of a file that can be restored
</div>

??? question "Show Answer"
    The correct answer is **C**. Plain text contains only characters, with no hidden formatting or application-specific structure, so any text editor can open it now or decades from now. Option A describes a closed format. Option B describes frontmatter, which lives inside a text file. Option D describes version history, not a file format.

    **Concept Tested:** Plain Text

    **See:** [Plain Text](index.md#plain-text)

---

#### 2. What is vendor lock-in?

<div class="upper-alpha" markdown>
1. When a vendor keeps the source code of its product private
2. When leaving a product costs so much that you stay anyway
3. When a provider's servers hold the main copy of your files
4. When a sync service copies one deletion to every device
</div>

??? question "Show Answer"
    The correct answer is **B**. Vendor lock-in is the condition in which leaving a product costs so much that you stay even when you would rather not. Option A describes proprietary software, which the chapter says is not in itself a defect. Option C describes cloud storage. Option D describes why sync is not a backup.

    **Concept Tested:** Vendor Lock-In

    **See:** [Proprietary Software and Vendor Lock-In](index.md#proprietary-software-and-vendor-lock-in)

---

#### 3. Where does frontmatter sit in a Markdown note?

<div class="upper-alpha" markdown>
1. At the very bottom of the file, after the last heading
2. In a separate folder that holds attachments
3. Inside a highlighted quotation with a tag
4. At the very top, between lines of three hyphens
</div>

??? question "Show Answer"
    The correct answer is **D**. Frontmatter is a block of metadata at the very top of a text file, separated from the body by a line of three hyphens before and after. It is not placed at the end (A) or stored with attachments (B). A quotation with a tag (C) is how several tools write a callout.

    **Concept Tested:** Frontmatter

    **See:** [Frontmatter, YAML and JSON](index.md#frontmatter-yaml-and-json)

---

#### 4. Why is a proprietary application not necessarily a source of closed data?

<div class="upper-alpha" markdown>
1. It can still store its files in open formats
2. It must publish its source code after a few years
3. It always keeps the main copy on your own device
4. It cannot legally prevent you from exporting data
</div>

??? question "Show Answer"
    The correct answer is **A**. Openness of format is separate from openness of software: a proprietary application can store Markdown or JSON that others can read. The chapter states no requirement to release source code (B). Proprietary tools may store data on servers (C). Nothing guarantees a complete export (D), which is why you should check structure too.

    **Concept Tested:** Open Format

    **See:** [Open Formats](index.md#open-formats)

---

#### 5. A tool exports one Markdown file per page but turns database relations into plain text. What has happened?

<div class="upper-alpha" markdown>
1. The relations were preserved but the words were lost
2. The export became a closed format that nothing can read
3. The words were preserved but the graph was discarded
4. The notes were synced to other devices without backup
</div>

??? question "Show Answer"
    The correct answer is **C**. An open format protects you only if it keeps structure as well as words. Here another program can read the content, but links and relationships between records became ordinary names. Option A reverses the outcome. Markdown remains an open format (B). Nothing in the situation involves sync (D).

    **Concept Tested:** Markdown

    **See:** [Open Formats](index.md#open-formats)

---

#### 6. Which statement best explains why sync is not the same as backup?

<div class="upper-alpha" markdown>
1. Sync works only at times when a device has no network connection at all
2. Sync copies deletions and corrupted files to every device
3. Sync keeps every earlier state of each file permanently
4. Sync stores files in a format that cannot be restored
</div>

??? question "Show Answer"
    The correct answer is **B**. Sync keeps copies on several devices consistent, so a mistake or a damaged file is faithfully copied everywhere. It needs connections to pass changes along, so A is wrong. It does not necessarily keep every earlier state (C), which is the job of version history. Sync says nothing about file format (D).

    **Concept Tested:** Sync

    **See:** [Local Storage, Cloud Storage and Sync](index.md#local-storage-cloud-storage-and-sync)

---

#### 7. An AI agent is about to rewrite many files in your plain-text vault. What is the best precaution?

<div class="upper-alpha" markdown>
1. Turn on sync so the edits reach every device at once
2. Rely on the editor's undo after the files are closed
3. Convert the notes to JSON so the agent edits them less
4. Commit the vault to Git before letting the agent run
</div>

??? question "Show Answer"
    The correct answer is **D**. A version-control commit keeps the exact prior state, so a bad bulk edit can be restored. Syncing (A) would spread any damage. An editor's undo lasts only until the file is closed (B). Converting to JSON (C) does not protect anything and makes hand editing harder. A separate backup off that disk is still needed.

    **Concept Tested:** Version History

    **See:** [Version History](index.md#version-history)

---

#### 8. A frontmatter line `owner: [[Ana Silva]]` is not read as a link. What should you do?

<div class="upper-alpha" markdown>
1. Put double quotes around the double-bracketed value
2. Replace the colon after `owner` with an equals sign
3. Move the line below the closing three hyphens
4. Change the double brackets to braces and add a comma
</div>

??? question "Show Answer"
    The correct answer is **A**. Brackets mean "list" to YAML, so a wiki link in frontmatter must be quoted as `"[[Ana Silva]]"`. YAML uses `key: value` lines, so an equals sign (B) is wrong. Moving the line into the body (C) stops it being a property. Braces and commas (D) would not produce a wiki link either.

    **Concept Tested:** YAML

    **See:** [Frontmatter, YAML and JSON](index.md#frontmatter-yaml-and-json)

---

#### 9. You save a web article for later use. Which habit follows the chapter's advice on clipping?

<div class="upper-alpha" markdown>
1. Keep only the article text so that the note stays short
2. Treat the clip itself as your finished permanent note
3. Keep the source address and date, and add why you kept it
4. Share the clipped copy widely so that it is preserved
</div>

??? question "Show Answer"
    The correct answer is **C**. A good clip saves Markdown with the source address and date, and it still needs a sentence saying why you kept it. Dropping the source (A) prevents checking it later. A clip is raw material, not the note itself (B). The chapter says to respect copyright and keep clips for your own use, which rules out D.

    **Concept Tested:** Web Clipper

    **See:** [Open Formats](index.md#open-formats)

---

#### 10. Which finding about a tool best indicates a high risk of lock-in?

<div class="upper-alpha" markdown>
1. Notes live on its servers and exports lose their relations
2. The software is proprietary but stores Markdown locally
3. Embedded queries must be rewritten in another editor
4. Attachments are kept together in one predictable folder
</div>

??? question "Show Answer"
    The correct answer is **A**. Data held only on a vendor's servers, combined with an export that loses structure, forces costly repair before you can leave. Proprietary software with local Markdown (B) opens elsewhere easily. Rewriting a few queries (C) is a limited cost. A predictable attachment folder (D) actually makes a move safer.

    **Concept Tested:** Cloud Storage

    **See:** [Proprietary Software and Vendor Lock-In](index.md#proprietary-software-and-vendor-lock-in)

---

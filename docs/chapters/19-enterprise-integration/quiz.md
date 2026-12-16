# Quiz: Enterprise Integration of Personal Knowledge Graphs

Test your understanding of enterprise integration of personal knowledge graphs with these review questions.

---

#### 1. What is a canonical entity?

<div class="upper-alpha" markdown>
1. Any note that happens to have far more links than the other notes around it
2. A private note that has been copied into a shared graph
3. A category that says what fields its members should have
4. The single agreed record that stands for a real-world thing
</div>

??? question "Show Answer"
    The correct answer is **D**. A canonical entity is one agreed record with a stable identifier that other records point to, so different wording can resolve to the same thing. A heavily linked note (A) is a hub. A copied private note (B) is not automatically agreed. A category with expected fields (C) is an entity type.

    **Concept Tested:** Canonical Entity

    **See:** [Canonical Entities and Master Data](index.md#canonical-entities-and-master-data)

---

#### 2. Why does the chapter advise flowing names and identifiers from the enterprise graph to writers first?

<div class="upper-alpha" markdown>
1. It lets the organization read private notes unnoticed
2. It helps writers at once and eases later publishing
3. It removes the need to name any data steward at all
4. It makes every personal note a part of master data
</div>

??? question "Show Answer"
    The correct answer is **B**. This direction gives the writer something useful, such as official names in autocomplete, takes nothing from them and leads their notes to use shared identifiers. It does not expose private notes (A), replace stewardship (C) or turn personal notes into master data (D), which is maintained deliberately.

    **Concept Tested:** PKG to EKG Integration

    **See:** [Enterprise Integration](index.md#enterprise-integration)

---

#### 3. Why should the shared graph be governed firmly but personal graphs lightly?

<div class="upper-alpha" markdown>
1. Personal graphs never contain any statement of any kind that would need to be checked
2. Shared graphs hold no definitions that could ever conflict
3. Heavy rules on private notes slow capture and deter writing
4. Governance tools cannot technically read Markdown files
</div>

??? question "Show Answer"
    The correct answer is **C**. Rules that reach into private notes make capture slower, and a graph nobody writes in has nothing to integrate. Shared data affects many users, so it needs agreed names and reviewed changes. Personal notes can be wrong (A), shared definitions can conflict (B) and no technical limit is claimed (D).

    **Concept Tested:** Governance

    **See:** [Governance and Data Stewardship](index.md#governance-and-data-stewardship)

---

#### 4. Three people's vaults say "Order API", "orders service" and "OAPI". How can each keep their wording and still be matched?

<div class="upper-alpha" markdown>
1. Record the same canonical identifier in each note
2. Require all three to delete their aliases and titles
3. Publish all three notes as separate shared entities
4. Ask search to guess the matches from similar spelling
</div>

??? question "Show Answer"
    The correct answer is **A**. A personal note can keep its own title and aliases and simply record a `canonical` link to the shared identifier. Forcing renames (B) takes away the author's wording. Three separate entities (C) split one system. Spelling similarity (D) is weak, and "OAPI" hardly resembles "orders service".

    **Concept Tested:** Master Data

    **See:** [Canonical Entities and Master Data](index.md#canonical-entities-and-master-data)

---

#### 5. You are granting a team access to a shared decision area whose membership often changes. What should you do?

<div class="upper-alpha" markdown>
1. Grant it to each of the people individually
2. Grant it to anyone who has the link
3. Grant it to every user in the company
4. Grant the permission to a named group
</div>

??? question "Show Answer"
    The correct answer is **D**. A sharing permission granted to a named group or role stays correct when people join or leave, without changing each grant. Individual grants (A) multiply upkeep and get forgotten. Anyone-with-the-link access (B) is easy to leak. Company-wide access (C) is far broader than the team needs.

    **Concept Tested:** Sharing Permission

    **See:** [Sharing Permissions and the Work and Personal Line](index.md#sharing-permissions-and-the-work-and-personal-line)

---

#### 6. Two sources name different people as on call for a system. What should conflict resolution do?

<div class="upper-alpha" markdown>
1. Keep both of the names side by side and let each individual reader pick one
2. Apply a written rule that names the source for that property
3. Use the newest edit for every property in the whole graph
4. Delete both values until the two people agree in a meeting
</div>

??? question "Show Answer"
    The correct answer is **B**. On-call ownership drives action, so one answer is needed, chosen by a rule written per property, such as trusting a designated source. Keeping both (A) suits opinions, not facts people act on. "Newest wins" everywhere (C) is poor for definitions. Deleting both (D) leaves nobody to call.

    **Concept Tested:** Conflict Resolution

    **See:** [Conflict Resolution](index.md#conflict-resolution)

---

#### 7. A published note links to `[[month close]]`, a private note that itself links to six private notes. What is the core tension?

<div class="upper-alpha" markdown>
1. Omitting it loses meaning, while copying it drags in private links
2. Publishing it creates duplicate people with the same first name
3. Linking it to the directory would change the note's author
4. Removing it would stop enterprise search from using permissions
</div>

??? question "Show Answer"
    The correct answer is **A**. This is the merge problem: a note depends on neighbors that may not come along. Text alone leaves a broken link, while copying linked notes pulls in more links and more private material. A short neutral definition can keep the meaning. Options B, C and D do not follow from this link.

    **Concept Tested:** Merge Problem

    **See:** [The Merge Problem](index.md#the-merge-problem)

---

#### 8. A user cannot open an incident note, yet an AI search summary quotes it. Which control failed?

<div class="upper-alpha" markdown>
1. The note lacked a canonical identifier for its system
2. The steward had not reviewed the note for staleness
3. Results were not filtered by the searcher's permissions
4. The author had used a personal title for the system
</div>

??? question "Show Answer"
    The correct answer is **C**. Enterprise search must apply the searcher's permissions at query time to results, counts, previews and AI-written summaries. A missing identifier (A), missing review (B) or personal title (D) might affect quality or matching, but none would let restricted content reach someone who may not open it.

    **Concept Tested:** Enterprise Search

    **See:** [Enterprise Search](index.md#enterprise-search)

---

#### 9. A manager proposes harvesting all private notes nightly into the shared graph to save effort. What is the best judgment?

<div class="upper-alpha" markdown>
1. Accept it, since more notes always give better answers
2. Reject it, since sharing should be by the author's choice
3. Accept it, provided a steward later removes any duplicates
4. Reject it, since personal graphs can never add any value
</div>

??? question "Show Answer"
    The correct answer is **B**. Publishing should be a deliberate act in which the author sees what will leave, because silent harvesting breaks the trust on which note-taking depends. More notes (A) include stale and sensitive ones. Later deduplication (C) does not restore consent. Personal knowledge is valuable when offered (D).

    **Concept Tested:** Work Versus Personal Notes

    **See:** [Enterprise Integration](index.md#enterprise-integration)

---

#### 10. Which integration design best combines the chapter's recommendations for a new team?

<div class="upper-alpha" markdown>
1. Copy every linked note on publish, then hide private titles later
2. Require strict types in personal vaults, then sync them nightly
3. Keep a new list of systems in each vault, then merge by spelling
4. Offer shared names to writers, then let them preview and publish
</div>

??? question "Show Answer"
    The correct answer is **D**. The design starts with names and identifiers flowing to writers and adds publish-by-choice with a preview. Copying all links (A) exposes material before it is hidden. Strict personal rules with automatic sync (B) slow capture and remove consent. Separate lists matched by spelling (C) ignore existing master data.

    **Concept Tested:** Enterprise Integration

    **See:** [Enterprise Integration](index.md#enterprise-integration)

---

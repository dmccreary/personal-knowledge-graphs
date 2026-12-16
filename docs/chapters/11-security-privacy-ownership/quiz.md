# Quiz: Security, Privacy and Ownership of Personal Knowledge

Test your understanding of security, privacy and ownership of personal knowledge with these review questions.

---

#### 1. What does authentication establish?

<div class="upper-alpha" markdown>
1. What you may do
2. Where data is stored
3. When access ends
4. Who you are
</div>

??? question "Show Answer"
    The correct answer is **D**. Authentication establishes identity, through a password, hardware key, single sign-on or a combination. Deciding what that identity may do (A) is authorization, the second step of access control. Storage location (B) is data residency. Ending access (C) is a matter of revocation or expiry. A person can be authenticated and still not authorized.

    **Concept Tested:** Authentication

    **See:** [Access Control, Authentication and Authorization](index.md#access-control-authentication-and-authorization)

---

#### 2. What is data residency?

<div class="upper-alpha" markdown>
1. The location where data is stored and processed
2. The length of time for which a provider will keep your files
3. The right to obtain a copy of your own data
4. The key holder's ability to read stored content
</div>

??? question "Show Answer"
    The correct answer is **A**. Data residency is the physical or legal location where data is stored and processed, which some laws and contracts restrict. Retention time (B) is not the definition. Option C describes an export right. Option D concerns encryption. A claim of storage in one region does not necessarily say where processing happens, so ask both.

    **Concept Tested:** Data Residency

    **See:** [Where Data Lives and Who Handles It](index.md#where-data-lives-and-who-handles-it)

---

#### 3. Why is it easier to manage permissions with role-based access control?

<div class="upper-alpha" markdown>
1. A person keeps every permission they have ever held
2. A person who changes teams needs only one new role
3. Each note carries its own separate list of people
4. Roles remove the need to authenticate any users
</div>

??? question "Show Answer"
    The correct answer is **B**. In role-based access control, permissions go to roles and people are assigned to roles, so a move changes one assignment instead of dozens of grants. Keeping old permissions (A) would break least privilege. Per-note lists of people (C) are what roles avoid. Authentication (D) is still needed.

    **Concept Tested:** Role-Based Access Control

    **See:** [Roles and Least Privilege](index.md#roles-and-least-privilege)

---

#### 4. Why is revocation not a complete remedy after data has been shared?

<div class="upper-alpha" markdown>
1. It applies only to accounts and never to API tokens
2. It deletes the owner's original notes along with access
3. It cannot recall what was already copied or exported
4. It takes effect only after the next weekly review
</div>

??? question "Show Answer"
    The correct answer is **C**. Revocation withdraws access going forward and should cover accounts, links, tokens and agents, but copies already made stay out of reach. That is a reason to grant narrowly in the first place. Revocation does cover tokens (A), does not delete originals (B) and is not tied to a review schedule (D).

    **Concept Tested:** Revocation

    **See:** [Roles and Least Privilege](index.md#roles-and-least-privilege)

---

#### 5. You consent to attend a meeting. What does the chapter say this covers regarding recording?

<div class="upper-alpha" markdown>
1. Nothing, because consent to each use is specific
2. Recording the meeting, but not sharing the file with anyone later
3. Recording and analysis by an outside AI service
4. Any use, provided the organizer is your employer
</div>

??? question "Show Answer"
    The correct answer is **A**. Consent is informed agreement to a particular collection or use. Agreeing to a meeting is not agreeing to be recorded, and agreeing to a recording is not agreeing to outside analysis. So options B and C extend consent too far. An employer organizing the meeting (D) does not turn attendance into general permission.

    **Concept Tested:** Consent

    **See:** [Privacy and Personal Information](index.md#privacy-and-personal-information)

---

#### 6. An agent only needs to summarize meeting notes. Which access follows least privilege?

<div class="upper-alpha" markdown>
1. Read, write and delete access to the whole vault
2. The same access as the person who started the agent
3. Read and share-onward access to every project
4. Read access to the meeting notes it summarizes
</div>

??? question "Show Answer"
    The correct answer is **D**. Least privilege gives a program only the access its task needs, for only as long as needed, so a confused agent or leaked token can damage little. Full vault rights (A) are far too broad. An agent needs its own role, not its starter's access (B). Sharing onward (C) is not part of summarizing.

    **Concept Tested:** Least Privilege

    **See:** [Roles and Least Privilege](index.md#roles-and-least-privilege)

---

#### 7. A team may read a project database, but only managers may see its budget values. Which control fits?

<div class="upper-alpha" markdown>
1. An audit log that records who opened the database
2. A column-level permission on the budget property
3. An expiring public link to the whole database
4. End-to-end encryption of every row in the database
</div>

??? question "Show Answer"
    The correct answer is **B**. A column-level permission restricts particular properties of records a person can otherwise see. An audit log (A) records access afterwards but prevents nothing. A public link (C) widens access. Encrypting rows (D) does not by itself separate one column for managers from the rest of the team.

    **Concept Tested:** Column-Level Permission

    **See:** [Roles and Least Privilege](index.md#roles-and-least-privilege)

---

#### 8. You keep work notes on your personal laptop and plan to take them when you leave. What should you check first?

<div class="upper-alpha" markdown>
1. The file format that the note tool uses to export
2. The encryption setting on the laptop's main disk
3. Your employment agreement and your employer's policy
4. The number of backlinks that each work note has
</div>

??? question "Show Answer"
    The correct answer is **C**. Having the files on your own disk is possession, which may come with none of the legal rights. Employment agreements commonly assign work created on the job to the employer, and policy states what you may take. Format (A), disk encryption (B) and backlinks (D) do not determine whether the notes are yours.

    **Concept Tested:** Data Ownership

    **See:** [Data Ownership and Intellectual Property](index.md#data-ownership-and-intellectual-property)

---

#### 9. A stakeholder cannot open a private note but sees a link titled `[[Ana performance concerns]]`. What is the problem?

<div class="upper-alpha" markdown>
1. The stakeholder has been authenticated more than once
2. The title itself leaks information about the hidden note
3. The audit log has changed the permissions on the note
4. The private note has been encrypted with the wrong key
</div>

??? question "Show Answer"
    The correct answer is **B**. Sharing some notes cuts a subgraph from a graph, and the cut edges still mention what was left behind, so a revealing title leaks even though the page stays closed. Data leakage is often accidental like this. Repeated sign-in (A), audit logs (C), which only record, and encryption keys (D) are unrelated.

    **Concept Tested:** Data Leakage

    **See:** [Roles and Least Privilege](index.md#roles-and-least-privilege)

---

#### 10. A service says your notes are "hosted in the EU" under a strict residency contract. What remains unanswered?

<div class="upper-alpha" markdown>
1. Whether the notes can be linked with double brackets
2. Whether the provider offers a free basic plan to users
3. Whether the notes have frontmatter at the top of files
4. Where the data is processed, including by other firms
</div>

??? question "Show Answer"
    The correct answer is **D**. A hosting statement says where data is stored, not necessarily where it is processed, and each third-party processor, such as a model company, adds to the chain. Trace that chain before relying on the claim. Link syntax (A), pricing tiers (B) and frontmatter (C) have no bearing on residency.

    **Concept Tested:** Third-Party Processor

    **See:** [Where Data Lives and Who Handles It](index.md#where-data-lives-and-who-handles-it)

---

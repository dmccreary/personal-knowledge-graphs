---
title: "Security, Privacy and Ownership of Personal Knowledge"
description: "Access control, authentication and authorization, data ownership and privacy, employer policy, intellectual property and the right to export"
generated_by: claude skill chapter-content-generator
date: "2026-12-15 16:58:34"
version: 1.11
---

# Security, Privacy and Ownership of Personal Knowledge

## Summary

This chapter covers access control, authentication and authorization, least privilege, revocation and audit logs, and then data ownership, privacy, consent, encryption and storage location. It also covers employer policy, intellectual property and the right to export. After it, students can assess whether a tool's controls fit a given sharing need.

## Concepts Covered

This chapter covers the following 21 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Access Control | 28 |
| Role-Based Access Control | 5 |
| Authentication | 8 |
| Authorization | 7 |
| Least Privilege | 1 |
| Data Ownership | 30 |
| Data Privacy | 10 |
| Personally Identifiable Info | 1 |
| Encryption | 1 |
| Data Leakage | 1 |
| Third-Party Processor | 2 |
| Data Residency | 1 |
| Audit Log | 1 |
| Revocation | 1 |
| Consent | 3 |
| Intellectual Property | 6 |
| Employer Policy | 5 |
| Backup and Restore | 3 |
| Column-Level Permission | 4 |
| Terms of Service | 1 |
| Export Right | 3 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Foundations of Personal Knowledge Management](../01-foundations-of-pkm/index.md)
- [Chapter 4: Knowledge Graphs and Knowledge Representation](../04-knowledge-graphs/index.md)
- [Chapter 6: Open Formats and Local-First Storage](../06-open-formats-storage/index.md)
- [Chapter 9: Importing, Exporting and Mapping Notes](../09-import-export-mapping/index.md)

---

!!! mascot-welcome "Who else is reading this?"
    ![Zettel waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Whooo's linked to whom, and who is allowed to know? A second brain holds things your first brain would never say out loud in a meeting. By the end of this chapter you will judge whether a tool's controls fit the sharing you have in mind.

The last two chapters moved notes between systems and connected services to them. Every such path is also a way for private knowledge to travel. This chapter gives you the vocabulary of control, ownership and privacy that the AI and enterprise chapters depend on.

## Access Control, Authentication and Authorization

**Access control** is the set of rules and mechanisms that decide who can do what to which data. It has two separate steps, often confused.

**Authentication** establishes *who you are*: a password, a hardware key, a single sign-on from your employer or a combination (multi-factor authentication). **Authorization** decides *what that identity may do*: read this note, edit that database, share nothing. A person can be correctly authenticated and still not authorized. Programs have identities too. The token in Chapter 10's API call authenticates a script, and the token's scope is its authorization.

Access types are more varied than read and write. In a graph, consider *read*, *add a link to*, *edit*, *rename*, *delete* and *share onward*. Allowing a colleague to add links to your note without editing it is a useful and distinct permission, though not every tool offers it.

## Roles and Least Privilege

**Role-based access control** (RBAC) grants permissions to *roles* and assigns people to roles. You do not grant Ana access to 40 notes; you grant the role *Platform engineer* access, and give Ana that role. When Ana changes teams, one assignment changes.

| Role | Project notes | Decision records | Incident notes | Personal notes |
|---|---|---|---|---|
| Note owner | Read, write | Read, write | Read, write | Read, write |
| Team member | Read, write | Read, add | Read | None |
| Stakeholder | Read | Read | None | None |
| AI agent (summaries) | Read | Read | None | None |

The table is illustrative, and its last row is the one people forget: an agent is a user of your notes and needs a role.

**Least privilege** means giving each person or program only the access required for its task, for only as long as needed. An agent that summarizes meetings does not need permission to delete notes. A weekly export script needs to read, not write. The benefit shows up on the bad day: a leaked token or a confused agent can only damage what it could touch.

**Column-level permission** restricts access to particular properties (columns) of records that a person may otherwise see. A team can read a database of projects while only managers read its *budget* column. Notion added column-level permissions in databases in October 2026, according to its release notes. In graph terms this is control over individual vertex properties, which matters because a single note often mixes shareable and sensitive facts.

**Revocation** is withdrawing access that was granted. It must cover every path: the account, the shared link, the API token, the connected agent. Revocation cannot recall what has already been copied or exported, which is a reason to grant narrowly in the first place.

An **audit log** is a time-stamped record of who accessed or changed what. It lets you answer "what did that connection read?" after the fact. A personal vault rarely has one; organizational tools often do.

!!! mascot-thinking "Sharing is a subgraph problem"
    ![Zettel pondering with one wing on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When you share some notes, you are cutting a subgraph out of a graph, and the cut edges still mention what you left behind. A link titled `[[Ana performance concerns]]` leaks plenty even if the page behind it stays closed.

#### Diagram: Role Based Access Explorer

<iframe src="../../sims/role-based-access-explorer/main.html" width="100%" height="606px"></iframe>

[Run Role Based Access Explorer Fullscreen](../../sims/role-based-access-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Role Based Access Explorer</summary>
Type: microsim
**sim-id:** role-based-access-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>
**Learning Objective:** The learner will apply role permissions to decide whether each of eight access requests is allowed.

**Prerequisites:** authorization, role, least privilege, column-level permission (sections above).

**Template:** https://github.com/dmccreary/conversational-ai/tree/main/docs/sims/rbac-architecture

**Evidence of Mastery:** The learner answers Allow or Deny for each request. Mastery is 7 of 8.

**Misconceptions:** (1) Being signed in means being allowed. (2) An agent has the access of the person who started it.

**Instructional Rationale:** Deciding individual requests requires applying the permission table.

**Content:**

The permission table is the chapter's role table. In addition, only Note owner and Team member may read the "budget" column of project notes.

| # | Request | Answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Team member edits a project note | Allow | Team members read and write project notes |
| 2 | Team member deletes a decision record | Deny | They may read and add only |
| 3 | Stakeholder reads a decision record | Allow | Stakeholders read decision records |
| 4 | Stakeholder reads an incident note | Deny | No access to incident notes |
| 5 | AI agent writes a summary into a project note | Deny | The agent role is read only |
| 6 | Stakeholder reads the budget column | Deny | The column is limited to owner and team |
| 7 | Team member reads an incident note | Allow | Team members read incident notes |
| 8 | AI agent run by the note owner reads a personal note | Deny | The agent has its own role, not the owner's |

**Provenance:** Illustrative policy written for this chapter.

**Rules:** Anything not granted is denied. Permissions follow the role of the actor making the request.

**Learner Activity:**

1. The learner reads a request and the table.
2. The learner chooses Allow or Deny.
3. The sim highlights the deciding cell.

**Feedback:** One attempt each, with the reason. Score "n of 8".

**Starting State:** Request 1 with "Would the system let this happen?"

**Chapter Anchors:** Four roles: note owner, team member, stakeholder, AI agent.
</details>

## Data Ownership and Intellectual Property

**Data ownership** asks who has the right to decide about data: to use it, share it, move it and delete it. Three things that people call ownership can come apart: *possession* (the files are on my disk), *control* (I can export and delete them) and *legal rights* (the law or a contract says they are mine). A vault of work notes on a personal laptop gives you possession and perhaps none of the rights.

**Intellectual property** covers legally protected creations of the mind, such as inventions, software, writing and trade secrets. Employment agreements commonly assign to the employer what you create in the course of your work, and confidentiality duties apply to what you learn there. Notes can contain both. Calling a graph *personal* does not change what the agreement says.

**Employer policy** is the organization's stated rules on tools, data handling, storage, AI services and what happens at departure. Before putting work content in a note tool, find the answers to these:

1. Which tools are approved for company information?
2. May company information be sent to an external AI service?
3. Who may see notes stored in company systems?
4. What may I take when I leave?

Laws differ by country and agreements differ by employer. This book gives no legal advice; where the stakes are real, ask someone qualified.

## Privacy and Personal Information

**Data privacy** is the right and practice of controlling how information about people is collected, used, shared and kept. In a PKG it concerns not only you. Your notes describe colleagues, clients, friends and family who did not agree to be in your graph.

**Personally identifiable information** (PII) is information that identifies a person, directly or in combination: name, address, identification numbers, or a job title plus a small team. Some categories, such as health information, carry stronger legal protection. A useful habit is to ask of any note about a person, "would I be comfortable if they read this?"

**Consent** is a person's informed agreement to a particular collection or use of information about them. Consent is specific: agreeing to a meeting is not agreeing to be recorded, and agreeing to a recording is not agreeing to have it analyzed by an outside service.

**Data leakage** is data reaching someone who should not have it, whether by attack or, more often, by accident: a public share link, a plugin that uploads content, a pasted prompt or a synced folder shared too widely.

!!! mascot-warning "The link anyone can open"
    ![Zettel raising a wing in caution](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    "Anyone with the link" sharing is easy to turn on and easy to forget. Share with named people or roles, set an expiry where you can and review your shared pages at your weekly review.

## Where Data Lives and Who Handles It

A **third-party processor** is an outside organization that handles data on your behalf, such as a sync provider, a transcription service or an AI model provider. Each processor is another set of terms, staff, subcontractors and possible failures. Trace the chain: a note tool may send text to a model company that you never chose directly.

**Terms of service** are the contract governing a service. For notes, look for what the provider may do with your content, whether it is used to train models, how deletion works and what notice you get before changes or shutdown.

**Data residency** is the physical or legal location where data is stored and processed, which some laws and contracts restrict. "Hosted in the EU" answers where it is stored and not necessarily where it is processed, so ask both.

**Encryption** scrambles data so that only a holder of the key can read it. *In transit* protects data moving over a network. *At rest* protects stored copies, though the provider usually holds the key. *End-to-end* encryption means only your devices hold the keys, so the provider cannot read the content, and usually cannot recover it if you lose the key.

## Backup, Restore and the Right to Export

**Backup and restore** are two halves of one safeguard. A **backup** is a separate copy kept so that data can be recovered; **restore** is the act of recovering it. A backup you have never restored is a hope. Keep at least one copy off the primary device and outside the sync service, and twice a year restore a few notes to prove it works.

An **export right** is your ability, granted by contract or law, to obtain a copy of your data in a usable form. Some privacy laws give individuals a right to obtain their personal data. A tool's export feature is what you have in practice. Check it *before* you need it, using the round trip of Chapter 9.

## Judging Fit

To assess a tool against a sharing need, state the need as requirements and test each one.

| Requirement (example) | Question to test | A failing sign |
|---|---|---|
| Share one project, not the vault | Can access be set below the whole space? | Only whole-workspace invitations |
| Contractors read but never export | Can export be restricted separately? | Read access always includes export |
| Know what an agent read | Is there an audit log for connections? | No record |
| Remove a departing member | Does revocation cover tokens and links? | Links stay live |
| Keep data in a region | Is storage *and* processing location stated? | Only storage is named |

## Worked Example: Sharing One Project

Sam wants to share the notes of one project with a team of five and one outside contractor, and to let an agent produce weekly summaries. The terms above turn a vague wish into a short design.

**Step 1: List the data and mark its sensitivity.** The project holds 60 notes. Four record a colleague's performance concerns, two contain a supplier's confidential price and the rest are design and decision notes. The counts are illustrative.

**Step 2: Separate before sharing.** The four personal remarks do not belong in a shared space at all, so they stay in Sam's private vault. The two price notes stay in the project and need a tighter rule.

**Step 3: Define roles, not people.**

| Role | Design and decision notes | Price notes | Delete | Export |
|---|---|---|---|---|
| Project member | Read, write | Read | No | Yes |
| Contractor | Read | None | No | No |
| Summary agent | Read | None | No | No |
| Project lead | Read, write | Read, write | Yes | Yes |

**Step 4: Test the edges.** Three questions find most mistakes. Does a design note link to a price note by a title that reveals the price? Can the contractor reach a hidden note through search results or a preview? Does the agent's summary quote a price note it read through some other permission? Each is tested by signing in as that role and trying.

**Step 5: Plan the ending.** The contract ends on a known date. Revocation on that day covers the contractor's account, any share links they were sent and any token they created. A calendar entry for that date is part of the design.

The whole design fits on half a page, which makes it something a reviewer can check. A tool that cannot express the *Export* column is not automatically ruled out, but the team should know that "read" then includes "keep a copy."

## Key Takeaways

- Authentication says who; authorization says what; both apply to programs and agents.
- Roles and least privilege keep permissions manageable and damage small.
- Possession, control and legal ownership are different, and employer agreements matter.
- Your notes hold other people's personal information, and consent is specific.
- Follow data to every processor, and know where it is stored and processed.
- Test backups and exports before you depend on them.

!!! mascot-celebration "Gatekeeper owl approved"
    ![Zettel celebrating with raised wings and sparkles](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now design roles for a shared subgraph, ask a service the right privacy questions and test whether a tool fits a sharing need. Your colleagues would thank you, if they knew.

[See Annotated References](./references.md)

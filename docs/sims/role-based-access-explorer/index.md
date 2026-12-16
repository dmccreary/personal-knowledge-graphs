---
title: "Role Based Access Explorer"
description: "Apply a role permission table to eight access requests, including requests made by an AI agent, and decide whether each is allowed."
image: sims/role-based-access-explorer/role-based-access-explorer.png
og:image: sims/role-based-access-explorer/role-based-access-explorer.png
twitter:image: sims/role-based-access-explorer/role-based-access-explorer.png
social:
   cards: false
status: built
library: p5.js
bloom_level: Apply
---

# Role Based Access Explorer

<iframe src="main.html" height="606px" width="100%" scrolling="no"></iframe>

[Run the Role Based Access Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 11: Security, Privacy and Ownership of Personal Knowledge](../../chapters/11-security-privacy-ownership/index.md){ .md-button }

To edit the sketch, paste the contents of `role-based-access-explorer.js` into the [p5.js editor](https://editor.p5js.org/) and set the editor's p5.js version to 2.x. The learning content is in the `CONFIG` block at the top of the file.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/role-based-access-explorer/main.html"
        height="606px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

Role-based access control grants permissions to roles and assigns people, and programs, to roles. This MicroSim gives you the permission table from Chapter 11 and eight requests. For each request, find the row for the actor's role and the column for what it touches, then choose **Allow** or **Deny**.

Two rules decide the hard cases:

- Anything not granted is denied.
- Permissions follow the role of the actor making the request. An AI agent started by the note owner still has the agent's role, not the owner's.

The table adds one column-level permission: only the note owner and team members may read the *budget* column of project notes. After each answer, the deciding cell is outlined.

### Controls

- **Allow and Deny buttons:** answer the request. The choice is final.
- **Next:** moves to the next request.
- **Play again:** starts a new round. Previous missed and Next missed review your misses on the results screen.

### Good to Know

- Only your first answer to each request in the first round counts toward mastery (7 of 8).
- The policy is illustrative. On a narrow screen the table uses short labels with a key.
- Nothing moves until you answer, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **apply** role permissions to decide whether each of eight access requests is allowed. (Bloom level: Apply.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Authorization, role, least privilege and column-level permission, from Chapter 11.

### Activities

1. **Predict (2 min).** A signed-in stakeholder opens an incident note. Allowed? Say why before you start.
2. **Decide (5 min).** Answer all eight requests and look at each deciding cell.
3. **Design (5 min).** Add a fifth role, such as an auditor, and write its row with least privilege in mind.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. A stakeholder edits a project note. *(Deny. Stakeholders only read project notes.)*
2. A team member adds a new decision record. *(Allow. Team members may read and add.)*
3. An AI agent reads a decision record. *(Allow. The agent role reads decision records.)*
4. Why can't an agent started by the owner read the owner's personal notes? *(Permissions follow the agent's own role.)*

### Connection to the Chapter

[Chapter 11](../../chapters/11-security-privacy-ownership/index.md) argues that an AI agent is a user of your notes and needs its own role. Giving it the owner's access would let one confused or compromised agent touch everything the owner can.

## References

1. [Role-based access control](https://en.wikipedia.org/wiki/Role-based_access_control). Wikipedia. Permissions granted to roles rather than to individuals.
2. [Principle of least privilege](https://en.wikipedia.org/wiki/Principle_of_least_privilege). Wikipedia. Give each user or program only the access it needs.
3. [Authorization](https://en.wikipedia.org/wiki/Authorization). Wikipedia. Deciding what an authenticated user may do.

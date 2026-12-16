# Quiz: Decision Records, Decision History and Decision Prediction

Test your understanding of decision records, decision history and decision prediction with these review questions.

---

#### 1. What does the decision rationale record?

<div class="upper-alpha" markdown>
1. The facts, constraints and pressures that forced a choice to be made at the time
2. The person who is accountable for the choice afterwards
3. The reasons for the choice, including what was traded away
4. The result observed once the choice has been carried out
</div>

??? question "Show Answer"
    The correct answer is **C**. The rationale says why this option was chosen and what cost was accepted, and it is the part most often lost. Option A describes the decision context. Option B describes the decision owner. Option D describes the outcome, which is added later and often skipped.

    **Concept Tested:** Decision Rationale

    **See:** [The Decision Record](index.md#the-decision-record)

---

#### 2. What is a decision log?

<div class="upper-alpha" markdown>
1. A linked set of records and the notes that they relied on
2. A simple chronological list of decisions
3. A reusable skeleton for writing new records
4. A test of predictions on held-back decisions
</div>

??? question "Show Answer"
    The correct answer is **B**. A decision log is a cheap list in time order, often one line each, that answers questions such as what was decided in March. Option A describes a decision history. Option C describes a decision template. Option D describes prediction evaluation, which checks a method on cases it did not learn from.

    **Concept Tested:** Decision Log

    **See:** [Decision Logs, Histories and Timelines](index.md#decision-logs-histories-and-timelines)

---

#### 3. Why should a decision have one named person as owner?

<div class="upper-alpha" markdown>
1. A query can only match records that name a single person
2. A single owner is allowed to edit old rationales freely
3. A record with several owners cannot be given a status
4. A group named as owner means in practice that no one is
</div>

??? question "Show Answer"
    The correct answer is **D**. The owner is accountable and gives others someone to ask, and naming a whole group usually leaves that role empty. Graph queries can handle several links (A). No owner should rewrite old reasoning (B), since changes go in a superseding record. Status is a separate field (C).

    **Concept Tested:** Decision Owner

    **See:** [The Decision Record](index.md#the-decision-record)

---

#### 4. What can a decision history answer that a decision log cannot easily?

<div class="upper-alpha" markdown>
1. Why something was decided and what depended on it
2. Which decisions were written down during March
3. How many lines of text each decision contains
4. Who first created the template the records use
</div>

??? question "Show Answer"
    The correct answer is **A**. A history links records to each other and to the people, projects and notes they relied on, so chains of `based_on` and `affects` can be followed. A log already answers what was decided in March (B). Line counts (C) and template authorship (D) are not the purpose of either.

    **Concept Tested:** Decision History

    **See:** [Decision Logs, Histories and Timelines](index.md#decision-logs-histories-and-timelines)

---

#### 5. What does a prediction explanation accomplish?

<div class="upper-alpha" markdown>
1. It proves beyond doubt that the prediction will turn out to be correct
2. It replaces the need to compare against a simple baseline
3. It shows why a prediction was made so it can be challenged
4. It removes the fairness concerns raised by past choices
</div>

??? question "Show Answer"
    The correct answer is **C**. An explanation, such as listing the most similar past decisions and their rationales, lets a person reject a resemblance that does not matter. It describes the method's reasoning and does not show the prediction is right (A). Baselines are still needed (B), and unfair history can still be imitated (D).

    **Concept Tested:** Prediction Explanation

    **See:** [Predicting Decisions](index.md#predicting-decisions)

---

#### 6. A team chose "buy" in 28 of 40 past decisions. What is the usual baseline for predicting their next choice?

<div class="upper-alpha" markdown>
1. Always predict "buy"
2. Flip a fair coin
3. Predict the last choice
4. Predict "build" for half
</div>

??? question "Show Answer"
    The correct answer is **A**. The usual prediction baseline is always guessing the most common answer, which here is "buy". A method must beat it to have learned anything useful. A coin (B), the previous choice (C) or an even split (D) are not the baseline the chapter describes, and some would be easier to beat.

    **Concept Tested:** Prediction Baseline

    **See:** [Predicting Decisions](index.md#predicting-decisions)

---

#### 7. A past choice has been reversed. How should you update the decision history?

<div class="upper-alpha" markdown>
1. Edit the old record so that it states the current choice
2. Delete the old record so that queries do not return it
3. Add a second rationale to the old record and keep its status
4. Write a new record that supersedes it and mark the old one
</div>

??? question "Show Answer"
    The correct answer is **D**. A superseding link corrects history without erasing it: the new record replaces the old, whose status becomes superseded, and the old reasoning stays readable. Editing (A) leaves only today's view. Deleting (B) breaks dependencies. Keeping the status as accepted (C) would tell readers to follow it.

    **Concept Tested:** Superseding Link

    **See:** [Decision Logs, Histories and Timelines](index.md#decision-logs-histories-and-timelines)

---

#### 8. You are writing a decision about moving a nightly report. Which entry belongs under Options considered?

<div class="upper-alpha" markdown>
1. The nightly report locks the orders table, and the order API then regularly times out
2. Move the report to a later hour: free, but orders arrive all night
3. The replica fits this quarter's budget and removes the lock
4. To be recorded after the system has run for one month
</div>

??? question "Show Answer"
    The correct answer is **B**. Options considered lists real alternatives with a line on why each was or was not chosen, which stops rejected ideas returning as new. Option A is context. Option C is rationale for the chosen option. Option D is the placeholder for the outcome, filled in later.

    **Concept Tested:** Options Considered

    **See:** [The Decision Record](index.md#the-decision-record)

---

#### 9. D-013 is based on D-012. If D-012 is later superseded, what follows for D-013?

<div class="upper-alpha" markdown>
1. It becomes superseded without anyone writing a record
2. It stays safe, since only direct edits affect a record
3. It should be deleted, along with the records it cites
4. It should be reviewed, since its foundation has moved
</div>

??? question "Show Answer"
    The correct answer is **D**. A `based_on` link means D-013 relied on D-012, so a change there calls for review, which a graph query can list. Review does not automatically change status (A); a new record would. The dependency means it is not automatically safe (B). History is preserved, never deleted (C).

    **Concept Tested:** Decision Query

    **See:** [Querying a History](index.md#querying-a-history)

---

#### 10. A method predicts 8 of 10 held-back decisions correctly, while the baseline gets 7. What is the best report?

<div class="upper-alpha" markdown>
1. The method is proven, since it reached eighty percent
2. There is no convincing evidence yet that it beats guessing
3. The method should now make the team's future decisions
4. The baseline is wrong, since it did worse than the method
</div>

??? question "Show Answer"
    The correct answer is **B**. The gap is a single decision in ten, which could easily be luck, and a team's habits may have changed. A high score alone (A) means little beside the baseline. A prediction is a prompt to examine a decision, never the decision (C). A baseline is expected to be beatable (D).

    **Concept Tested:** Prediction Evaluation

    **See:** [Predicting Decisions](index.md#predicting-decisions)

---

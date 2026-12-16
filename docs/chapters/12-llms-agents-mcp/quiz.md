# Quiz: Language Models, AI Assistants, Agents and MCP

Test your understanding of language models, AI assistants, agents and MCP with these review questions.

---

#### 1. What is a context window?

<div class="upper-alpha" markdown>
1. The most text a model can consider at once
2. The screen where a chat answer is displayed
3. The period of time covered by training data
4. The list of tools a server makes available
</div>

??? question "Show Answer"
    The correct answer is **A**. The context window is the maximum amount of text, measured in tokens, that a model can consider at once, covering instructions, supplied material, conversation and reply. It is not a screen area (B) or the training period (C), after which built-in knowledge is frozen. Available tools (D) are described inside the input.

    **Concept Tested:** Context Window

    **See:** [Prompts, Context Windows and AI Assistants](index.md#prompts-context-windows-and-ai-assistants)

---

#### 2. What is the Model Context Protocol?

<div class="upper-alpha" markdown>
1. A file of standing rules that agents are expected to read in any project folder
2. A method that turns each note into a list of nearby numbers
3. An open standard connecting AI applications to tools and data
4. A service that picks which model handles each user request
</div>

??? question "Show Answer"
    The correct answer is **C**. MCP, introduced by Anthropic in November 2024, is an open standard with servers that expose capabilities and clients that connect to them. Option A describes an agent instruction file. Option B describes producing embeddings. Option D describes a model router, which trades quality against cost and speed.

    **Concept Tested:** Model Context Protocol

    **See:** [The Model Context Protocol](index.md#the-model-context-protocol)

---

#### 3. What is an embedding?

<div class="upper-alpha" markdown>
1. A file of standing rules for agents working in a folder
2. A link that opens an application and asks it to act
3. A vendor's unit for metering how much a model is used
4. A list of numbers representing the meaning of a piece of text
</div>

??? question "Show Answer"
    The correct answer is **D**. An embedding is a list of numbers produced by a model so that texts with similar meaning get nearby numbers, which is what semantic search compares. Option A describes an agent instruction file. Option B describes a URI scheme link. Option C describes AI credits, which meter heavier requests.

    **Concept Tested:** Embedding

    **See:** [Embeddings and Semantic Search](index.md#embeddings-and-semantic-search)

---

#### 4. Why can a model asked about your private decision give a plausible but wrong answer?

<div class="upper-alpha" markdown>
1. It reads through your whole vault but always weighs the oldest notes most heavily
2. It lacks your notes, yet still produces likely-sounding text
3. It refuses to use any material that is placed in its input
4. It searches the public web and copies the first result found
</div>

??? question "Show Answer"
    The correct answer is **B**. A model's built-in knowledge is frozen at training and excludes your private notes, but it keeps producing plausible text, sometimes phrased as if it were about you. It cannot read a vault unless something supplies it (A). It does use supplied material (C). Web searching (D) is not part of the basic model.

    **Concept Tested:** Large Language Model

    **See:** [Large Language Models](index.md#large-language-models)

---

#### 5. Sam asks a personal agent to prepare a brief every Monday. Two contacts are named Maria. How can the agent find the right person's open tasks?

<div class="upper-alpha" markdown>

1. Search for every note containing Maria and choose the newest task
2. Search for Monday in the subject lines of all recent messages
3. Keep a separate task list for each agent and compare names
4. Follow the meeting's attendee link to the person and then to open tasks
</div>

??? question "Show Answer"
    The correct answer is **D**. The agent takes several steps toward Sam's goal. Both the calendar and email roles can follow links to the same person record. A name alone is ambiguous, a subject line can omit the date and separate lists can drift apart.

    **Concept Tested:** Agent Coordination via a PKG

    **See:** [Personal Agents and the PKG](index.md#personal-agents-and-the-pkg)

---

#### 6. When a model calls a tool, what actually runs the function?

<div class="upper-alpha" markdown>
1. Software you control, which is able to refuse
2. The model itself, inside its context window
3. The notes, through their frontmatter fields
4. The prompt, once it has been fully written
</div>

??? question "Show Answer"
    The correct answer is **A**. In tool calling the model only asks for a function to be run, naming it and its inputs. The application runs it, returns the result and the model continues. The model never runs anything itself (B). Notes (C) and prompts (D) are inputs, not programs. This is where limits can be enforced.

    **Concept Tested:** Tool Calling

    **See:** [Tool Calling and AI Agents](index.md#tool-calling-and-ai-agents)

---

#### 7. You need to find the note containing an exact error code. Which search should you rely on first?

<div class="upper-alpha" markdown>
1. Semantic search
2. Keyword search
3. A model router
4. A source-grounded chat
</div>

??? question "Show Answer"
    The correct answer is **B**. Semantic search is good at paraphrase and weak at exactness, so error codes, part numbers and initials are better found by keywords. Semantic search (A) may return similar but wrong items. A model router (C) picks models, not notes. A grounded chat (D) still depends on retrieval. Good systems combine both searches.

    **Concept Tested:** Semantic Search

    **See:** [Embeddings and Semantic Search](index.md#embeddings-and-semantic-search)

---

#### 8. You want an agent to read your notes but never delete them. Which MCP server design achieves this?

<div class="upper-alpha" markdown>
1. One that asks the model not to delete notes
2. One that runs through a larger context window
3. One that offers only search and read tools
4. One that returns every note in a single reply
</div>

??? question "Show Answer"
    The correct answer is **C**. A server defines the boundary of what an agent can do, so a server with only `search_notes` and `read_note` cannot delete, whatever the model asks. A request in words (A) is not an enforced limit. Window size (B) affects how much is considered. Returning everything (D) sends more content out.

    **Concept Tested:** MCP Server

    **See:** [The Model Context Protocol](index.md#the-model-context-protocol)

---

#### 9. You want every agent working in your vault to follow standing rules, such as never editing `raw/`. What should you write?

<div class="upper-alpha" markdown>
1. An agent instruction file in that folder
2. A new embedding for the protected folder
3. A URI scheme link that opens the folder
4. A longer prompt each time you ask anything
</div>

??? question "Show Answer"
    The correct answer is **A**. An agent instruction file, often named `AGENTS.md` or `CLAUDE.md`, tells agents the structure, conventions and prohibitions of a project. Embeddings (B) support search. A URI link (C) opens an application and asks for an action. Repeating rules in prompts (D) is easy to forget and is not standing.

    **Concept Tested:** Agent Instruction File

    **See:** [Tool Calling and AI Agents](index.md#tool-calling-and-ai-agents)

---

#### 10. An answer cites a real note about vendor A to claim vendor B meets a requirement. Where did the pipeline fail?

<div class="upper-alpha" markdown>
1. In capture, since the note was never written into the vault
2. In export, since the note lost its links during a move
3. In authentication, since the agent signed in incorrectly
4. In generation, since the cited note does not support it
</div>

??? question "Show Answer"
    The correct answer is **D**. The note was retrieved and cited, but the model misread it and combined facts about two vendors, a hallucination that a citation does not prevent. The note exists, so capture (A) worked. Nothing was moved (B), and retrieval of the text shows access worked (C). Open cited notes before acting.

    **Concept Tested:** Hallucination

    **See:** [Retrieval-Augmented Generation and Grounding](index.md#retrieval-augmented-generation-and-grounding)

---

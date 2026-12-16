# Quiz: APIs, NLP Services and Autocomplete

Test your understanding of APIs, NLP services and autocomplete with these review questions.

---

#### 1. What is a webhook?

<div class="upper-alpha" markdown>
1. An add-on that runs inside an application to extend it
2. An address a service calls when something happens
3. An interface served only to programs on your own computer
4. A request a client repeats every minute to check for news
</div>

??? question "Show Answer"
    The correct answer is **B**. A webhook reverses the direction of a request: you give a service an address and it calls you when an event occurs. Option A describes a plugin. Option C describes a local API. Option D is polling, the very thing a webhook replaces. A receiver should check signatures and cope with repeated events.

    **Concept Tested:** Webhook

    **See:** [Webhooks and Plugins](index.md#webhooks-and-plugins)

---

#### 2. In a REST API, which web method is used to read data?

<div class="upper-alpha" markdown>
1. POST
2. PATCH
3. DELETE
4. GET
</div>

??? question "Show Answer"
    The correct answer is **D**. In a REST API each thing has an address, and standard web methods act on it. `GET` reads. `POST` (A) creates, `PATCH` (B) changes an existing item and `DELETE` (C) removes it. Responses are usually JSON, often carrying identifiers that a second request can follow to traverse the graph.

    **Concept Tested:** REST API

    **See:** [APIs and Web Services](index.md#apis-and-web-services)

---

#### 3. What is a local API?

<div class="upper-alpha" markdown>
1. An interface offered over a network using web protocols to anyone
2. An add-on that runs inside an application to draw new views
3. An interface served on your computer and reachable only from it
4. A service that calls an address you give when events happen
</div>

??? question "Show Answer"
    The correct answer is **C**. A local API is served by an application running on your own computer and reachable only from it, which keeps data on the machine. Option A describes a web service. Option B describes a plugin, and option D a webhook. Any program holding the key can still read what the key allows.

    **Concept Tested:** Local API

    **See:** [APIs and Web Services](index.md#apis-and-web-services)

---

#### 4. How do named entity recognition and entity linking differ?

<div class="upper-alpha" markdown>
1. One finds names in text; the other decides which entity each means
2. One extracts the text from scanned images; the other translates it for its readers
3. One suggests links while typing; the other removes unused links
4. One stores entities in a registry; the other exports them as files
</div>

??? question "Show Answer"
    The correct answer is **A**. Named entity recognition marks spans that name things and assigns categories. Entity linking then matches each span to a particular note or registry entry, such as choosing Project Atlas over the book of maps. Text extraction (B) comes before both. Options C and D describe neither step.

    **Concept Tested:** Entity Linking

    **See:** [Text Extraction and NLP Services](index.md#text-extraction-and-nlp-services)

---

#### 5. Why is text extraction a place where silent errors enter a pipeline?

<div class="upper-alpha" markdown>
1. It assigns every name a fixed category before any of the text can be read by anyone
2. It sends every note to an outside service without consent
3. It changes the identifiers that link notes to one another
4. Later steps work on its output, which may be wrong unnoticed
</div>

??? question "Show Answer"
    The correct answer is **D**. Extraction turns a PDF, image or recording into plain text, and every later step depends on that text. Columns read in the wrong order or a misheard name can pass through without any error message. Categorizing names (A) is recognition. Extraction need not be external (B) and does not alter identifiers (C).

    **Concept Tested:** Text Extraction

    **See:** [Text Extraction and NLP Services](index.md#text-extraction-and-nlp-services)

---

#### 6. Why does the chapter warn about installing many plugins?

<div class="upper-alpha" markdown>
1. A plugin is only able to run during periods when the network is fully disconnected
2. A plugin usually has the application's access to your vault
3. A plugin always converts your notes into a closed format
4. A plugin replaces the need for any API between programs
</div>

??? question "Show Answer"
    The correct answer is **B**. A plugin usually runs with the application's own access, so it can read the whole vault and may send data elsewhere. That is why the chapter advises installing few, preferring maintained ones and checking what each sends. Plugins often connect to outside services (A). Options C and D are not claimed.

    **Concept Tested:** Plugin

    **See:** [Webhooks and Plugins](index.md#webhooks-and-plugins)

---

#### 7. A service showed 600 suggestions and the user accepted 270. What is the acceptance rate?

<div class="upper-alpha" markdown>
1. 45 percent
2. 22 percent
3. 27 percent
4. 55 percent
</div>

??? question "Show Answer"
    The correct answer is **A**. Acceptance rate is suggestions accepted divided by suggestions shown, and 270 divided by 600 is 0.45. That is above the practitioner heuristic of about 30 percent, though the chapter says to test such targets. A value of 55 percent (D) is the share rejected, and B and C do not follow from these figures.

    **Concept Tested:** Suggestion Acceptance Rate

    **See:** [Judging a Suggestion Service](index.md#judging-a-suggestion-service)

---

#### 8. You design a PKG API operation that records a statement. What should it require besides subject, relation and object?

<div class="upper-alpha" markdown>
1. A folder, so that each statement has one location
2. A rank, so that autocomplete can order the results
3. A source, so that provenance is captured at once
4. A canvas position, so that it can be drawn later
</div>

??? question "Show Answer"
    The correct answer is **C**. The chapter's `add` operation requires a source, because making provenance a required argument is far easier than collecting it later. A folder (A) is not part of recording a relationship. Ranking (B) is computed from use when suggesting. Canvas positions (D) belong to layout and add no meaning to the statement.

    **Concept Tested:** Personal Knowledge Graph API

    **See:** [A Personal Knowledge Graph API](index.md#a-personal-knowledge-graph-api)

---

#### 9. You want your pipeline to react as soon as a meeting finishes, without asking repeatedly. What should you use?

<div class="upper-alpha" markdown>
1. A nightly batch job that reads through every transcript
2. A GET request sent from the pipeline each minute
3. A plugin that you start by hand after meetings
4. A webhook that the meeting service calls
</div>

??? question "Show Answer"
    The correct answer is **D**. A webhook lets the service call your receiver when an event happens, so no repeated asking is needed. A nightly batch (A) reacts hours late. A `GET` every minute (B) is the polling you want to avoid. A plugin started by hand (C) depends on your memory rather than the event.

    **Concept Tested:** API

    **See:** [Webhooks and Plugins](index.md#webhooks-and-plugins)

---

#### 10. Service A is cheap and fast but accepted 18 percent of the time. What is the most sensible next step?

<div class="upper-alpha" markdown>
1. Show more suggestions at once so that more can be accepted
2. Narrow its scope to raise how often its suggestions are taken
3. Keep it unchanged, since a low cost outweighs interruptions
4. Add many more sources before measuring how they are used
</div>

??? question "Show Answer"
    The correct answer is **B**. Below about 30 percent, suggestions tend to annoy more than help, and limiting scope, such as to people on the current project, can raise relevance. More suggestions (A) increase interruptions. Low cost (C) does not repay lost attention. The chapter advises starting with few sources and measuring before adding more (D).

    **Concept Tested:** Autocomplete

    **See:** [Judging a Suggestion Service](index.md#judging-a-suggestion-service)

---

# Integrating NLP Tools

Natural language processing (NLP) tools analyze the text a person types. Large language models such as BERT and GPT have made these tools far more capable, and they are changing how concepts are edited and linked in a PKG. This page reviews where NLP fits in a PKG integration, and what to decide before you add it.

## What NLP Can Do for a PKG

| Capability | What it does | PKG example |
|------------|--------------|-------------|
| Classification | Assigns a note to categories | Suggest a tag or a type for a new note |
| Named entity extraction | Finds people, products, places and dates in text | Offer to turn `Acme Widget` into a link to the product concept |
| Fact extraction | Finds statements about entities | Suggest the edge `Acme Widget` *made-by* `Acme Corp` |
| Date and context resolution | Interprets relative references | Replace "yesterday" with a link to yesterday's date, so you can later find all notes from that day |
| Suggestion | Predicts the next words or the next link | Autocomplete a concept name, or propose the link as you type |

The last row is the idea behind a machine-learning assisted PKG: the tool proposes new concepts and links, and the author accepts or rejects each one.

## When to Run It

When in the editing workflow the NLP service runs matters as much as what it does:

- **While typing.** An inference over a large model can be expensive, and as-you-type checks must return in roughly 100 ms. Reserve this path for lightweight suggestions.
- **On save.** A short delay is acceptable, so this suits entity extraction for the note just written.
- **In a nightly batch.** Adding keywords or proposing links across the whole PKG at the end of the day is much cheaper, and it can use a larger model.

## Design Rules

1. **Suggest, don't change.** The model proposes, and the author accepts. A tool that silently edits notes erodes trust in the graph.
2. **Measure the acceptance rate.** Log accepted and rejected suggestions as described in [Autocomplete](autocomplete.md#acceptance-rate), and treat a low rate as a sign to change or remove the feature.
3. **Link to the registry.** An extracted entity is most useful when it is matched to an identifier in the enterprise registry, not stored as a new, unconnected string. See [Registry vs. Repository](../concepts/registry-vs-repository.md).
4. **Mind where the text goes.** Personal notes can contain sensitive and proprietary information. Before sending note text to an outside service, check what the organization permits, and prefer a model that runs inside your own environment for private notes.
5. **Track cost.** Calls to large models are charged per use. A feature that runs on every keystroke for every employee can cost more than its productivity gain.

## Measuring the Value

An NLP feature has to justify its cost with a number that a finance person can understand. One example from the PKG integration material is customizing spell checking: if every one of 10,000 employees spends a few seconds adding the same company terms to a local dictionary, that lost time can be estimated from the hourly cost of knowledge workers. A service that fills the dictionary from terms that peers have already confirmed turns that into a measurable saving.

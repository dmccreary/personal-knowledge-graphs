# Working with Formal Taxonomies and Ontologies

Many organizations start with a simple flat business vocabulary: a list of terms and their definitions. Over time the list gains structure, and the structure gains rules. Knowing where a vocabulary sits on that path tells you how to connect it to your PKG.

## From Vocabulary to Ontology

| Level | What it adds | Example |
|-------|--------------|---------|
| Business vocabulary | Terms and definitions | A glossary of company acronyms |
| Taxonomy | Broader/narrower hierarchy | `Product > Hardware > Laptop` |
| Thesaurus | Synonyms and *related* links | `Laptop` also known as `Notebook computer` |
| Ontology | Classes, typed relationships and logical rules | Every `Employee` works for exactly one `Department` |

Each step makes the knowledge easier to validate and query, and costs more effort to create and maintain. This is the same trade-off between free-form capture and structure that runs through the whole book; see [What is a PKG?](../intro/what-is-a-pkg.md).

## Tools You Will Meet

- **Ontology editors**, such as Protege, define classes and relationships and check them for consistency.
- **Enterprise taxonomy and ontology management systems** add review workflows and role-based access control for the people who curate the vocabulary.
- **Graph databases** store the result and enforce the types on every vertex and edge.

The W3C languages behind these tools are RDFS and OWL, which are layered on [RDF](rdf.md), and SKOS for vocabularies.

## Connecting a PKG to a Formal Vocabulary

1. **Start with the terms, not the rules.** Import the vocabulary's preferred labels and alternate labels as the list that autocomplete suggests. See [Autocomplete](autocomplete.md).
2. **Use the vocabulary's identifiers.** Store the term's stable identifier in the note's metadata, so that the note can be matched to the vocabulary later.
3. **Add types gradually.** Allow authors to mark a note with a type from the ontology, but do not require it. A little bit of semantics goes a long way.
4. **Keep the curated copy separate.** The ontology is owned by its stewards. Personal notes refer to it and never edit it; a request to add or change a term goes through the stewards' review process. This is the registry/repository split described in [Registry vs. Repository](../concepts/registry-vs-repository.md).

## What to Watch For

- **Label drift.** A term renamed in the ontology leaves old notes using the earlier label. Match on identifiers, not labels.
- **Over-constraining authors.** If saving a note requires filling in many required fields, people stop taking notes. Apply strict rules to the curated graph, and keep personal notes light.
- **Two vocabularies, one concept.** Different departments often define the same term differently. A PKG makes this visible, which is useful information for the knowledge managers.

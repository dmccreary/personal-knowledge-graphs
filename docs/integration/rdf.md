# Working with RDF

The Resource Description Framework (RDF) is the W3C standard way of representing graph-structured knowledge so that it can be shared between systems. This page describes RDF briefly, and the methods we use to import it into and export it from a PKG.

## RDF in One Page

RDF stores everything as **triples**: a subject, a predicate and an object. Each subject and predicate is identified by a URI, which gives every concept a globally unique name. An object is either another URI or a literal value such as a string.

```turtle
@prefix ex:   <https://example.org/pkg/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

ex:London  rdfs:label    "London" ;
           skos:altLabel "Greater London" ;
           ex:locatedIn  ex:England .

ex:AdaLovelace  rdfs:label "Ada Lovelace" ;
                ex:bornIn  ex:London .
```

This is Turtle, one of several ways to write RDF. The same triples can be written as RDF/XML, N-Triples or JSON-LD.

## Mapping a PKG to RDF

| PKG | RDF |
|-----|-----|
| A note | A resource with a URI |
| The note title | `rdfs:label` (or `skos:prefLabel`) |
| An alias | `skos:altLabel` |
| A typed link in the metadata | A triple whose predicate is the relationship |
| An untyped `[[link]]` | A triple with a generic predicate such as `ex:linksTo`, or a standard one like `dcterms:relation` |
| The `type:` metadata field | `rdf:type` |

Two decisions matter most:

1. **How to mint URIs.** Build the URI from a stable identifier, not from the title, so that renaming a note does not change its identity. See [Permalinks and PURLs](autocomplete.md#permalinks-and-purls).
2. **What to do with untyped links.** An untyped `[[link]]` carries less meaning than an RDF predicate. Map it to one generic predicate rather than inventing a meaning that the author never gave.

## Importing RDF into a PKG

1. Load the triples with an RDF library, and select the resources you want, for example every resource of a given `rdf:type`.
2. Create one note per resource. Use the label as the title and the other labels as aliases.
3. Write each predicate that points to another resource as a typed link in the note's metadata, and each literal as a plain property.
4. Keep the original URI in a metadata field such as `uri:`, so the note can be matched to the source later and exported back without duplicating it.

## Exporting a PKG to RDF

Run the same mapping in reverse. Each note becomes a resource, each metadata property a triple, and each body link a generic-predicate triple. Choose one namespace for the whole export, and publish it as Turtle or JSON-LD.

## Limits of RDF for PKGs

Plain RDF has no direct way to put attributes on an edge, such as the date a relationship was created or who asserted it. Workarounds exist (reification, named graphs and RDF-star), but they add complexity. If your edges need many attributes, a labeled property graph may fit better; see [Labeled Property Graphs](lpg.md).

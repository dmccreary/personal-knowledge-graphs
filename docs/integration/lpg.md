# Integrating Labeled Property Graphs into Your PKG

Labeled Property Graphs (LPGs) differ from RDF databases in that by default, every relationship has both a type and any number of attributes.  Attributes are key-value pairs that can be optionally indexed for fast performance at scale.

In this section, we will describe the process of moving data from a PKG into an LPG or from an LPG into your PKG.  We will discuss the differences in the data model and some ways to preserve information as it moves between these formats.

## Two Types of LPGs: Fixed and Flexible Schemas

There are two main types of LPG.

1. **Fixed Schema** - these LPGs require uniform schema representations for all vertices and edges.
2. **Flexible Schema** - these LPGs let you add new labels, relationship types and properties as you go, with optional constraints that you can add later.

For example, TigerGraph is a schema-first system, where you define the vertex and edge types before loading data. Neo4j lets you create labels and properties on the fly. A PKG is naturally closer to the flexible kind, because authors invent new concepts and links constantly. A fixed-schema target works best as the destination for *curated* content that has passed a review.

## Mapping a PKG to an LPG

| PKG | LPG |
|-----|-----|
| A note | A vertex (node) |
| The `type:` metadata field | The vertex label |
| The note title and other metadata | Vertex properties |
| A typed link | An edge whose type is the relationship |
| An untyped `[[link]]` | An edge with a generic type such as `LINKS_TO` |
| Alias | A list property on the vertex |

The main advantage over RDF is that an edge can carry its own key-value properties. A `LINKS_TO` edge can record the note it was written in, who created it, and when, without any special workaround.

## Loading Notes into an LPG

A graph database loads nodes and edges separately. In Cypher, the query language used by Neo4j and supported by other LPG products, one note and one link look like this:

```cypher
MERGE (a:Person {name: "Ada Lovelace"})
MERGE (c:City   {name: "London"})
MERGE (a)-[:BORN_IN {source: "ada-lovelace.md"}]->(c)
```

`MERGE` creates the vertex only if it does not already exist, which is what you want when the same concept is mentioned in many notes. The two-table approach described in [Flat Files](flat-files.md) is a good way to prepare the data: a bulk loader can read `nodes.csv` and `edges.csv` directly.

## Exporting from an LPG to a PKG

Query for the vertices and edges you want and write one note per vertex. The vertex label becomes the `type:` field, the properties become metadata, and each outgoing edge becomes a typed link. Any edge property has no place in plain Markdown, so decide whether to drop it, or to store it in the metadata block.

## What Is Lost on the Way

Moving between a PKG and an LPG always loses something. Plan for these cases:

- **PKG to LPG:** the order and prose of the note body. Keep the body as a text property, or keep the Markdown file and store only its path.
- **LPG to PKG:** edge properties, and any constraints the database enforced.

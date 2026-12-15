# What is a PKG?

A personal knowledge graph (PKG) is a new class of software that lets you take notes as a flexible, non-linear knowledge graph. Each note is a vertex, and each link between notes is an edge. The term was introduced in a 2019 research agenda by Krisztian Balog and Tom Kenter, and it has become popular because of a new generation of note-taking tools such as Roam Research and Obsidian that store notes this way.

## A Short History of Linked Notes

PKGs are the latest step in a long evolution toward linking ideas to other ideas:

1. **Note cards** - linked index-card systems such as the Zettelkasten ("slip box") put one idea on each card and recorded how it related to other cards. The rules *one concept per card* and *link concepts together* still apply to PKGs.
2. **Hypermedia and hypertext** - in the 1960s any part of a document could be linked to any other part of that document or of another document. Hypertext became the basis of the Hypertext Markup Language (HTML).
3. **The Semantic Web** - in 2001 Tim Berners-Lee and colleagues proposed adding relationship *types* to web links, to make distributed but connected information easier to store and query.
4. **Personal note-taking software** - outliners, mind-mapping tools and cloud-synchronized apps such as Evernote kept your notes in sync across devices, but did not make linked knowledge easy to capture or exchange.
5. **Markdown** - created in 2004, Markdown is a lightweight way to write structured text without the effort of HTML. It has become the default way to document code on GitHub, in Jupyter notebooks and in project microsites.
6. **PKGs** - combine concept linking, Markdown and knowledge graphs. Typing `[[` in front of a word or phrase turns it into a vertex in the graph.

## Why PKGs Are Popular

New information in almost every field grows quickly, and a simple web search is like drinking from a firehose. PKG users give five main reasons for adopting them:

1. **Quickly organize thoughts.** Autocomplete tells you whether a concept is already in your PKG, so you can link new ideas to existing ones as you type.
2. **Lower your cognitive load.** Short-term memory holds only a fixed number of things. A PKG is a "second brain": a persistent shadow of the key concepts and relationships that you would otherwise forget.
3. **Promote non-linear thinking.** A document forces one fixed order of sections. A graph lets every topic connect to any other, which is closer to how insights actually arrive.
4. **Long-term persistence.** Organizations change knowledge tools every few years and lose knowledge each time. Plain-text Markdown files give knowledge a better chance of outliving the tool.
5. **Break writer's block.** Keep many small graphs of ideas and watch them grow, like a digital garden. When a subgraph holds about a dozen good ideas, it may be ready to become a blog post.

## Wikis, Knowledge Graphs, and Types

A wiki also links pages, so what makes a PKG different? In a wiki, every page has the same type (a document, card or concept) and every link has the same meaning (*is related to*). A **typed** knowledge graph lets each vertex and edge have a specific type, such as `Employee`, `Product` or `located-in`.

Types matter because rules can be attached to them, and those rules enforce the consistency that makes a graph easy to query, much as SQL queries a traditional database. A little bit of semantics goes a long way: adding a few simple types to vertices and edges is the main way to add meaning to a PKG and make it reusable.

| Tool | Structure | Rules | Typical use |
|------|-----------|-------|-------------|
| Text editor (Notepad) | None | None | Quick capture, disconnected from everything else |
| Wiki | One page per concept | Unique page names | Shared, linked documents |
| PKG | One note per concept, links between notes | Unique names, merge prompts, aliases | Personal notes connected to your own graph |
| Graph database or ontology editor | Typed vertices and edges | Many rules | Curated enterprise knowledge |

The more rules a system has, the more consistent and queryable its knowledge becomes, and the slower it is to capture new knowledge. Much of this book is about managing that tension.

## Open Problems in PKG Tools

PKG tools are young, and they have clear limits that matter once you want to use them in an organization:

- **Sharing.** Sharing part of a PKG with a team usually means crude import and export steps.
- **Visualization.** Subgraph layouts are limited, and automatic layouts change as you add notes.
- **Typed relationships.** Most tools do not let you add types or attributes to links.
- **Access control.** Most PKG tools are cloud-backed desktop tools or websites without fine-grained, role-based access control, so you cannot grant a team read or write access to a subset of your graph.
- **Ownership.** The word "personal" implies that you own your second brain, which can collide with an employer's concern for its intellectual property.

The [Integration](../integration/index.md) section of this book addresses these problems from the point of view of an organization that wants to connect many PKGs without losing what makes them useful.

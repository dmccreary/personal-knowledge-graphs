# Autocomplete, APIs, and Data Formats

Autocomplete is where a PKG and the enterprise meet. As a person types a note, the editor can suggest concepts that already exist, either in their own PKG or in shared enterprise sources. A good suggestion saves keystrokes and, more importantly, links the new note to the right existing concept instead of creating a duplicate.

## The As-You-Type Loop

The general pattern is to treat every character typed as an event. After each keystroke, a set of rules decides whether there is a chance to add an edge to an existing concept. If there is, the user accepts the suggestion with a key such as Tab, which fills in the rest. If not, they keep typing and nothing happens.

The author usually signals that they want a link to a particular *kind* of thing. People already do this on social media:

| Trigger | Suggests | Source |
|---------|----------|--------|
| `[[` | Any concept in your own PKG | Your PKG |
| `@` | A person | The company employee directory |
| `g:` | A business term or acronym | The company glossary |
| `w:` | A Wikipedia article | Wikipedia |
| `#` | A tag | Your PKG |

A prefix like `g:` can name any glossary. An industry-specific glossary can use its own prefix, so one editor can draw on many sources.

## Start Small

Start with the integrations that people use most, such as a list of employees and the company glossary. Run experiments with a prefix like `g:` for the company glossary and `w:` for Wikipedia, and measure how often the suggestions are used. If adoption is low, remove them.

## Scope and Sort Order

A suggestion list is only useful if it is short and in the right order. Listing every employee in a large company is not helpful. Limit the scope to the people in your social network or on the current discussion, and sort by how recently or how often you have mentioned them. The scope and sort rules can be contextual and complicated, which shows how much work a scalable autocomplete service takes.

## Acceptance Rate

Every time the editor makes a suggestion, log whether the user accepted it. The share of suggestions that are accepted is the **acceptance rate**, and it is the most important health measure for any autocomplete feature. If users accept fewer than about one-third of suggestions, the feature becomes more annoying than helpful, and they turn it off, taking your feedback with them. Aim for an acceptance rate of 30% or higher before rolling a feature out to production.

## Response Time

Suggestions that appear as the user types have to be fast. Real-time autocomplete services need to answer within about a tenth of a second (100 ms). A slower service cannot be used in the as-you-type loop, and the same suggestion might be better delivered later, as in a summary of suggested links at the end of the day. Service-level agreements for faster responses can also bring charge-back fees that the user does not want to pay.

## Permalinks and PURLs

Suggested links are only as good as the identifiers behind them. Links to files inside a document management system break when someone moves the file or changes folder permissions. Link only to locations your organization has committed to never changing. These are called **permalinks** or **PURLs** (persistent URLs).

You can provide this by managing your internal domain names carefully, so that a link such as `http://glossary.mycompany.com/#term` keeps working even when the servers that host the glossary change.

Two practices keep links healthy:

1. Use tools that monitor for broken links, and fix them proactively when content moves.
2. Use bidirectional links where the tool supports them. If you rename a concept's page, every link to it is updated, which gives you very cheap, consistent relationship management.

As a rule of thumb, about 60% of the value of a knowledge graph is in the vertices and 40% in the relationships. Broken links discourage people from creating new ones.

## APIs and Data Formats

The suggestion sources are usually exposed as a small web API: the editor sends the typed prefix and some context, and the service returns a ranked list of candidates with their labels and identifiers. The formats on the wire are typically JSON, and the sources behind them are the formats covered in this section of the book: [flat files](flat-files.md), [RDF](rdf.md), [labeled property graphs](lpg.md) and [formal vocabularies](formal-ontologies.md). Choosing the API format matters less than agreeing on stable identifiers for the things being suggested.

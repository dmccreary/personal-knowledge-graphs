# References: Importing, Exporting and Mapping Notes

1. [Comma-separated values](https://en.wikipedia.org/wiki/Comma-separated_values) - Wikipedia - Explains CSV structure, quoting and common incompatibilities. It shows why a flat file cannot carry a graph's links without an agreed convention.

2. [Record linkage](https://en.wikipedia.org/wiki/Record_linkage) - Wikipedia - Covers deterministic and probabilistic matching of records about the same thing. It is the theory behind the chapter's entity resolution and duplicate detection.

3. [Data mapping](https://en.wikipedia.org/wiki/Data_mapping) - Wikipedia - Describes matching fields between data models. It frames the chapter's mappings from Markdown to property graphs and RDF. Read it before writing your own.

4. Data Matching - Peter Christen - Springer - Christen lays out record linkage as a clear pipeline of cleaning, blocking, comparing, classifying and evaluating, a diagram that makes duplicate detection easy to design.

5. Principles of Data Integration - AnHai Doan, Alon Halevy and Zachary Ives - Morgan Kaufmann - The authors organize schema mapping around mediated schemas and source descriptions, showing precisely how information can be lost or preserved between two models.

6. [Import notes](https://help.obsidian.md/import) - Obsidian Help - Describes importing from other note tools. Compare its per-source caveats with the chapter's warning that attachments and links need testing.

7. [Export your Notion content](https://www.notion.com/help/export-your-content) - Notion Help - Explains export formats and what they contain. A real case for planning a round trip and listing what may not survive it.

8. [Pandoc User's Guide](https://pandoc.org/MANUAL.html) - Pandoc - The manual for a widely used document converter with many Markdown dialect options. Useful for batch conversion and for seeing how flavors differ.

9. [RFC 4180: CSV Files](https://www.rfc-editor.org/rfc/rfc4180) - RFC Editor - A short description of the common CSV format. It settles quoting and line-break rules that often break exports. Check it when an import misaligns.

10. [R2RML: RDB to RDF Mapping Language](https://www.w3.org/TR/r2rml/) - W3C - A standard language for declaring how tables become triples. It shows what a written, repeatable mapping looks like. Compare it with your own mapping table.

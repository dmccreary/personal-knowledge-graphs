# Integrating Flat Files: CSV and Spreadsheets

A flat file is a table: rows and columns with no nesting. CSV files and spreadsheets are the simplest form of structured data to integrate into a PKG, and they are familiar and ubiquitous in large organizations. That makes them a good way to get started, but they also have real drawbacks.

## Pros and Cons

| Strengths | Weaknesses |
|-----------|------------|
| Everyone already has them | No standard way to say what a column means |
| Any spreadsheet tool can edit them | No types, so a number and a code that looks like a number are indistinguishable |
| Simple to generate and parse | Relationships need a second table, or get squeezed into one cell |
| Easy to diff and store in Git | Spreadsheet tools silently change data, such as dropping leading zeros or reformatting dates |

## Representing a Graph in Two Tables

A graph needs two lists, one for vertices (nodes) and one for edges (relationships):

**nodes.csv**

```csv
id,name,type,aliases
1,London,City,
2,England,Country,
3,Ada Lovelace,Person,Augusta Ada King
```

**edges.csv**

```csv
source,relationship,target
1,located-in,2
3,born-in,1
```

Give every node a stable `id` that never changes, even if the name does. The edge list refers to ids, not names, so renaming a concept cannot break a relationship.

## From CSV to PKG Notes

The short script below turns the two tables into one Markdown note per node, using the metadata-property convention for typed links described in [Interoperability Challenges with Markdown](markdown.md#adding-typed-links):

```python
"""Turn a node list and an edge list into one Markdown note per node."""
import csv
import sys
from pathlib import Path

nodes_file, edges_file, out_dir = sys.argv[1:4]
Path(out_dir).mkdir(parents=True, exist_ok=True)

with open(nodes_file, newline="", encoding="utf-8") as f:
    nodes = {row["id"]: row for row in csv.DictReader(f)}

links = {node_id: [] for node_id in nodes}
with open(edges_file, newline="", encoding="utf-8") as f:
    for edge in csv.DictReader(f):
        target = nodes[edge["target"]]["name"]
        links[edge["source"]].append((edge["relationship"], target))

for node_id, node in nodes.items():
    lines = ["---", f"type: {node['type']}"]
    if node["aliases"]:
        lines.append(f"aliases: [{node['aliases']}]")
    for relationship, target in links[node_id]:
        lines.append(f'{relationship}: "[[{target}]]"')
    lines += ["---", "", f"# {node['name']}", ""]
    Path(out_dir, f"{node['name']}.md").write_text("\n".join(lines), encoding="utf-8")
```

Run it with:

```bash
python3 csv_to_notes.py nodes.csv edges.csv notes
```

For the example data it writes `Ada Lovelace.md` containing:

```markdown
---
type: Person
aliases: [Augusta Ada King]
born-in: "[[London]]"
---

# Ada Lovelace
```

## Practical Advice

1. Save as UTF-8 CSV, and open it in a text editor to check it before you trust it.
2. Keep ids as text. A spreadsheet may turn `007` into `7`.
3. Check for duplicate names before the import; see the name rules in [Importing](importing.md).
4. Treat the spreadsheet as an exchange format, not as the master copy. Once the data is in your PKG, decide which side is authoritative, so edits are not made in both places.
5. Going the other way is the same idea in reverse: walk the notes, write one row per note to `nodes.csv`, and one row per link to `edges.csv`. See [Exporting](exporting.md).

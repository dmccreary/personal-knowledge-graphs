# References: Enterprise Integration of Personal Knowledge Graphs

1. [Master data management](https://en.wikipedia.org/wiki/Master_data_management) - Wikipedia - Explains maintaining one agreed record for core entities. It supports the chapter's canonical entities and the matching of private nodes to them.

2. [Data governance](https://en.wikipedia.org/wiki/Data_governance) - Wikipedia - Describes decision rights, policies and accountability for data. It frames the stewardship roles the chapter assigns. Personal notes entering shared graphs need it.

3. [Enterprise search](https://en.wikipedia.org/wiki/Enterprise_search) - Wikipedia - Covers indexing and searching across organizational sources, including access control. It shows why permissions must follow content into search results.

4. Master Data Management - David Loshin - Morgan Kaufmann - Loshin explains architecture choices, from registry to centralized hub, that make clear where the authoritative version of an entity lives and who may change it.

5. DAMA-DMBOK: Data Management Body of Knowledge - DAMA International - Technics Publications - DAMA's wheel diagram places governance at the center of the other data disciplines, a widely copied picture of why stewardship touches everything.

6. [What is a Semantic Layer?](https://enterprise-knowledge.com/what-is-a-semantic-layer/) - Enterprise Knowledge - A consultancy's account of connecting enterprise content and data through shared meaning. It shows the kind of target a personal graph might integrate with.

7. [Shapes Constraint Language (SHACL)](https://www.w3.org/TR/shacl/) - W3C - A standard for validating graph data against rules. Useful for checking contributed notes before they join a shared graph. Start with its first examples.

8. [ODRL Information Model 2.2](https://www.w3.org/TR/odrl-model/) - W3C - A standard vocabulary for permissions, prohibitions and duties. It shows how sharing conditions can travel with data. Permissions should not live only inside one application.

9. [Security Filter Pattern](https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search) - Microsoft Learn - Shows one way to trim search results by user permission. A concrete design for preventing private content from leaking. The same idea applies to agent retrieval.

10. [FAIR Principles](https://www.go-fair.org/fair-principles/) - GO FAIR - Findable, accessible, interoperable and reusable data principles. A checklist for identifiers and metadata when knowledge moves between systems. Accessible does not mean open to everyone.

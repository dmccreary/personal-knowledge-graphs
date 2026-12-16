# References: Language Models, AI Assistants, Agents and MCP

1. [Large language model](https://en.wikipedia.org/wiki/Large_language_model) - Wikipedia - Covers tokens, training, context windows and known limitations. It supplies background for the chapter's account of how assistants produce answers.

2. [Retrieval-augmented generation](https://en.wikipedia.org/wiki/Retrieval-augmented_generation) - Wikipedia - Explains supplying retrieved documents to a model before it answers. It supports the chapter's discussion of grounding answers in your own notes.

3. [Model Context Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol) - Wikipedia - Summarizes MCP's purpose, architecture and adoption, including security concerns. A neutral overview to read before the official specification. It also notes related tools.

4. Hands-On Large Language Models - Jay Alammar and Maarten Grootendorst - O'Reilly Media - The authors are known for visual explanations: hundreds of diagrams make tokens, embeddings, semantic search and retrieval pipelines visible step by step.

5. AI Engineering - Chip Huyen - O'Reilly Media - Huyen frames building with models as a progression from prompting to retrieval to agents, with evaluation throughout, giving a practical way to decide what a task needs.

6. [What is the Model Context Protocol?](https://modelcontextprotocol.io/docs/getting-started/intro) - modelcontextprotocol.io - The official introduction to hosts, clients, servers, tools and resources. It is the authoritative place to check the chapter's MCP terms.

7. [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) - Jay Alammar - A widely used picture-by-picture explanation of attention. Read it to see what happens inside the model the chapter treats from outside.

8. [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) - Lewis et al., arXiv - The paper that named retrieval-augmented generation. It shows the original motivation: letting a model consult an external store of knowledge.

9. [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) - Anthropic - Distinguishes fixed workflows from agents that choose their own steps, with design patterns. It sharpens the chapter's line between assistants and agents.

10. [Lost in the Middle](https://arxiv.org/abs/2307.03172) - Liu et al., arXiv - Shows that models can miss information placed mid-context. Evidence for why more retrieved notes do not always give better answers.

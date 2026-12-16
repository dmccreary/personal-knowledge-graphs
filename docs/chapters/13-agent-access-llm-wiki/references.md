# References: Agent Access, the LLM Wiki and Agent Memory

1. [Human-in-the-loop](https://en.wikipedia.org/wiki/Human-in-the-loop) - Wikipedia - Describes systems that require human judgment at key points. It supports the chapter's pattern of reviewing agent changes before they are saved.

2. [Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent) - Wikipedia - Defines agents that perceive and act toward goals. It gives a foundation for reasoning about what access an agent actually needs.

3. [Temporal database](https://en.wikipedia.org/wiki/Temporal_database) - Wikipedia - Explains valid time and transaction time. It is the underlying idea behind agent memory that records when each fact was true.

4. Human-Centered AI - Ben Shneiderman - Oxford University Press - Shneiderman's two-dimensional diagram shows that high automation and high human control can coexist, replacing the single autonomy slider with a better design question.

5. Artificial Intelligence: A Modern Approach - Stuart Russell and Peter Norvig - Pearson - Russell and Norvig's agent loop of percepts, actions and performance measures gives a unifying frame for asking what an agent sees, changes and is judged by.

6. [llm-wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) - Andrej Karpathy, GitHub Gist - The original note proposing that a model maintain an interlinked Markdown wiki from raw sources. The primary source for this chapter's LLM wiki pattern.

7. [Zep: A Temporal Knowledge Graph Architecture for Agent Memory](https://arxiv.org/abs/2501.13956) - Rasmussen et al., arXiv - A vendor-authored preprint on dated facts in agent memory. It illustrates the design and is a good exercise in grading a source.

8. [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) - Simon Willison - Explains why private data, untrusted content and external communication are dangerous together. An easy rule for designing safe access. Apply it before connecting any agent.

9. [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) - OWASP Gen AI Security Project - Describes the risk of agents with more functions, permissions or autonomy than needed, with mitigations that mirror the chapter's read and write boundaries.

10. [Equipping agents with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) - Anthropic - Introduces skills as folders of instructions loaded when needed. It shows one concrete meaning of portable skills for agents. Compare it with the chapter's description.

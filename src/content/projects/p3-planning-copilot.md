---
code: P3
title: Agentic planning copilot
question: Can a planner ask "what if demand rises 20% next month?" in plain English and get a correct, explained answer?
status: Planned
order: 3
---

- **How it works:** an LLM agent that calls tools instead of guessing: SQL on the P1 data, the P1 forecaster and the P1 optimiser, plus retrieval over policy documents.
- **Evaluation:** a 50-question test set with known answers, accuracy, cost and latency per query, and a list of failure cases with fixes.
- **Result to report:** answer accuracy on the test set and the cost per correct answer.

# ADR-000: [Short Title of Architectural Decision]

* **Status:** [PROPOSED | ACCEPTED | SUPERSEDED]
* **Date:** [YYYY-MM-DD]
* **Deciders:** [Lead Architect / Team / Agent]
* **Consulted:** [Stakeholders]

---

## 1. Context & Problem Statement

[Describe the context and problem being faced. What requirements, constraints, or pain points prompted this decision? E.g., state management complexity, database choice, dependency injection mechanism, or API boundary.]

---

## 2. Decision Drivers

* [Driver 1, e.g., Testability without heavy mocking]
* [Driver 2, e.g., Bundle size reduction for mobile & web]
* [Driver 3, e.g., Elimination of AI drift and architectural violations]
* [Driver 4, e.g., Strict runtime validation]

---

## 3. Considered Alternatives

### Option A: [Name of Alternative 1]
* **Description:** [Brief summary]
* **Pros:** [Good aspects]
* **Cons:** [Drawbacks / Why it was rejected]

### Option B: [Name of Alternative 2]
* **Description:** [Brief summary]
* **Pros:** [Good aspects]
* **Cons:** [Drawbacks / Why it was rejected]

---

## 4. Decision & Rationale

**Chosen Option:** [Option Name]

[Explain why this option was chosen, how it satisfies the decision drivers, and how it aligns with the core Antigravity principles: Mechanical Guardrails, Behavioral Guardrails, and Cognitive Memory.]

---

## 5. Consequences & Invariants

### Positive Consequences
* [What becomes easier or faster?]
* [How does this improve code quality or prevent drift?]

### Negative Consequences / Trade-offs
* [What friction or discipline is introduced?]
* [Mitigation strategy for any downsides]

### Invariants (Rules That Must Never Be Broken)
1. [Invariant 1, e.g., No JSX in use-cases]
2. [Invariant 2, e.g., Services passed only via DI arguments]

# Demo Brief — S4/S5: Octane Pipeline & AI Code Review

> **Use case:** 5-minute discovery or demo pitch on a client call, no notice required.

---

## 1. 30-Second Value Pitch

> *"Most development teams spend more time coordinating review cycles and chasing quality gates than writing code. S4 and S5 give your developers an AI delivery pipeline that plans, implements, and reviews code in parallel — with mandatory human approval at every production gate. You get 10× throughput on SAP BTP development without losing auditability or control."*

---

## 2. Key Differentiators

- **Multi-agent parallelism** — Octane distributes CAP app tasks across a swarm of specialised Claude agents running concurrently. A feature that would take a single developer a week is broken into parallel tracks (CDS modelling, service implementation, test authoring) that complete in hours.
- **Structured quality gates** — VibeCheck (automated health assertion) and ConsensusRound (multi-agent peer review) are first-class CRDs in the pipeline. No PR merges until every gate passes, enforced by the operator, not by convention.
- **Human-in-the-loop, not human-in-the-way** — Approvals are matrix-chat messages (e.g. Teams/Slack). The SA or tech lead approves a single summary card; the agent pipeline resumes automatically. Production control stays with humans; toil stays with AI.

---

## 3. Demo Talking Points (5 minutes)

### Minute 1 — Set the scene
- Show a real customer scenario: *"Add a new CAP service endpoint with XSUAA scopes, HANA persistence, and full test coverage."*
- Point out that this is a 2–3 day task manually. Ask the audience how many of these they need per sprint.

### Minute 2 — OctaneProject → OctaneWorkflow
- Open the OctaneProject YAML: show `spec.agents`, `spec.patterns`, and `spec.qualityGates`.
- Explain the lifecycle: `Pending → Planning → Running → Reviewing → Done`.
- Key message: *declarative, version-controlled, no custom CI scripts.*

### Minute 3 — Agents in motion
- Show a live (or recorded) Octane run: leader agent decomposes the ImplementationRequest into OctaneTasks; swarm agents pick up CDS, service, and test subtasks in parallel.
- Highlight the Paperclip run log — every agent action is auditable.

### Minute 4 — S5 Code Review gate
- Show a PR opened by the swarm. Trigger the AI review: domain-specific Claude reviewer comments on CAP anti-patterns, XSUAA scope mismatches, missing HANA index.
- Show coverage gate: 80% threshold enforced; PR blocked until tests pass.
- Key message: *your SA reviews one approval card, not 200 diff lines.*

### Minute 5 — Close
- Show the merged PR, running app on BTP Cloud Foundry, green pipeline.
- Reiterate: *one SA overseeing 4–6 AI engineers delivering concurrently.*
- Ask: *"How many SAP BTP projects do you have in backlog right now?"*

---

## 4. Common Customer Questions & Answers

**Q1: How do we know the AI-generated code is production quality?**
> Every OctaneTask output passes VibeCheck (automated assertions: linting, type-check, test run) before reaching ConsensusRound (2+ AI peer reviewers flag issues). Then human approval is required at the OctaneWorkflow gate. We have the same quality bar as a senior engineer review — enforced by the operator, not by trust.

**Q2: Our code is sensitive — can we run this on-premise / in our BTP subaccount?**
> Yes. The Octane controller runs inside your Kubernetes cluster (or BTP Kyma). Agent API calls go to Anthropic (Claude) over HTTPS; no source code leaves your infrastructure. We can scope Claude to anonymised task descriptions if required. Kyverno policies enforce namespace isolation so your tenant is fully separated.

**Q3: What happens when an agent makes a mistake?**
> The pipeline is designed for failure. Any failing VibeCheck blocks the workflow and creates a blocked task with the error in the Paperclip board. A human (or escalation agent) resolves it; the pipeline resumes from the last checkpoint. No partial merges, no silent failures. The audit trail in Paperclip shows exactly which agent produced which output.

---

## 5. When to Escalate — Scenarios Needing Solution Architect

| Signal | Why escalate | Who |
|---|---|---|
| Customer asks for custom OctanePattern or multi-repo topology | Requires architecture review; pattern design is outside standard S4 scope | Solution Architect |
| Integration with existing on-premise S/4HANA or legacy ABAP | Touches S7 (Integration Suite) and potentially S9 scope | Integration Specialist + SA |
| Compliance, data residency, or audit requirements beyond standard BTP | May require S6 (Security Engineering) and legal sign-off | BTP Security Engineer + SA |
| Deal size > L or multi-year managed service ask | Pricing, SLA, and staffing model negotiation needed | SA + CEO |
| Customer wants Gitea self-hosted instead of GitHub | Supported but requires infra planning for Gitea operator install | Octane Orchestration Specialist (self — schedule follow-up) |

---

*Prepared by: OctaneOrchestrationSpecialist · [DXF-31](/DXF/issues/DXF-31) · 2026-04-13*

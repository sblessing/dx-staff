# Demo Brief — S4: AI-Accelerated CAP Application Development

> **Use case:** You have a client call in 30 minutes. This one-pager gets you ready.

---

## 1. 30-Second Value Pitch

> *"Traditional SAP CAP development takes weeks of boilerplate, architecture debates, and back-and-forth review cycles. With our AI-accelerated pipeline, you hand us a plain-English ImplementationRequest and we deliver a production-ready, reviewed PR with a live preview environment — typically in hours, not weeks. Your SAP architects stay focused on decisions; our Octane pipeline does the heavy lifting."*

---

## 2. Key Differentiators vs. Traditional SAP CAP Development

| | Traditional | DXF AI-Accelerated (S4) |
|---|---|---|
| **Kickoff to first runnable code** | 2–5 days | 2–6 hours |
| **Architecture alignment** | Manual whiteboard sessions | Octane Architect agent generates CDS schema + ADRs automatically |
| **Review cycles** | Multiple PRs, async feedback | Refinery + Verifier agents enforce standards before the PR is raised |

**Three headline differentiators:**

1. **Zero-to-PR in hours** — the Octane scaffold → architect → worker → integrator → refinery → verifier pipeline eliminates the setup tax on every engagement.
2. **Consistent SAP-grade quality** — every delivery includes CDS domain model, OData V4 service, Fiori Elements annotations, HANA schema, and XSUAA/IAS wiring — nothing left as a TODO.
3. **Customer controls scope, not timeline** — the ImplementationRequest is the contract. Customers see exactly what they asked for reflected in the PR diff, with automated test coverage already in place.

---

## 3. Demo Talking Points — 5-Minute Walk-Through

### Minute 0–1 — Context set
- "Imagine you need a Leave Request CAP service, end to end, wired into HANA and protected by XSUAA — how long does that take your team today?"
- Let the customer answer. Typical: 1–2 sprint cycles.

### Minute 1–2 — Show the ImplementationRequest
- Open the YAML/JSON ImplementationRequest artefact.
- Key fields to highlight: domain, entities[], services[], integrations[], fioriElements, securityModel.
- "This is the only human input. Everything else is automated."

### Minute 2–3 — Walk the pipeline stages

ImplementationRequest → Scaffold agent (project skeleton, package.json, mta.yaml) → Architect agent (CDS schema, associations, ADRs) → Worker agents xN (service handlers, custom logic, annotations) → Integrator agent (BTP service bindings, XSUAA config, HANA artefacts) → Refinery agent (code quality, lint, SAP best-practice checks) → Verifier agent (unit + integration tests, OData smoke tests)

Each stage commits to a feature branch — full traceability.

### Minute 3–4 — Show the PR
- Open the GitHub/Gitea PR raised by the pipeline.
- Point out: diff size, test results, Fiori preview URL, CAP preview environment link.
- "This is what lands in your repository. Your team reviews a working application, not scaffolding."

### Minute 4–5 — Tie back to value
- Ask: "Where does your team spend most of its time today — architecture, coding, or review?"
- Position: DXF compresses all three. The customer's engineers stay in the high-value review loop.
- Close: "We can scope your first engagement in 30 minutes and have a PR by end of week."

---

## 4. Complexity Tier Examples

| Tier | Scope | Typical Output | Timeline |
|---|---|---|---|
| **S — Small** | Single-entity service, one UI annotation set (e.g. Leave Balance read service) | 1 CDS entity, 1 OData V4 service, basic Fiori list/detail | 2–4 hours |
| **M — Medium** | Multi-entity domain with approvals workflow (e.g. Travel Request + Approval) | 4–6 CDS entities, associations, draft-enabled service, XSUAA roles, CAP workflow integration | 1–2 days |
| **L — Large** | Cross-module domain with remote S/4HANA integration (e.g. Procurement approval with S/4 PO sync) | 8–12 CDS entities, CAP remote services, BTP Integration Suite iFlow, Event Mesh wiring, HANA schema migrations | 3–5 days |
| **XL — Extra Large** | Full sub-application suite (e.g. HR self-service portal — 5 linked CAP services, multi-tenant) | Multiple CAP apps, shared domain model, IAS multi-tenant trust, HANA partitioning, CF deployment via btp-autopilot, Fiori Launchpad tile config | 1–3 weeks |

---

## 5. Common Customer Questions and Objections

### Q1: "How much can we customise the generated code?"
**A:** The PR is plain SAP CAP code — no proprietary lock-in, no code generator artefacts to maintain. Your team owns the repository and can modify any file. The ImplementationRequest is versioned; if you change requirements, you re-run the pipeline and get a new diff against the existing code. Our Refinery agent respects existing customisations via a merge strategy.

### Q2: "What happens when the AI gets the business logic wrong?"
**A:** The Verifier agent runs automated OData smoke tests and unit tests before the PR is raised. Any failure blocks the PR and triggers a retry loop. For complex business rules, the ImplementationRequest supports a customLogic section with plain-English descriptions that the Worker agent translates — and your architect reviews the diff before merge. You stay in control of the review gate.

### Q3: "Is this just code generation? We tried that before and it created more maintenance debt."
**A:** Fair concern. Classic code generators produce static templates you cannot update without re-running from scratch and losing your changes. Octane operates on a feature-branch-per-pipeline-run model: the diff is always against your current main branch. The pipeline knows what already exists and only adds or changes what is necessary. Architectural decisions are recorded as ADRs in the repo — so the *why* is documented, not just the *what*.

---

## 6. When to Escalate

| Scenario | Escalate to |
|---|---|
| Customer wants a multi-tenant SaaS product on BTP (not a single-tenant app) | **Solution Architect (S9)** — requires IntentSpec to DesignSpec scoping before any ImplementationRequest |
| The engagement involves more than 3 remote S/4HANA integrations or IDoc/EDI flows | **Integration Specialist (S7)** — bring in for iFlow design before pipeline run |
| Customer asks for custom Octane pipeline stages, new CRD types, or pipeline observability | **Octane Orchestration Specialist (S4/S5)** — pipeline engineering is out of scope for the CAP Developer role |
| Engagement size is XL and spans more than one CAP application or requires btp-autopilot landscape provisioning | **Solution Architect** to own the dx-starter phase gate; CAP Developer delivers within that guardrail |
| Security requirements include custom OAuth2 flows, Vault/OpenBao secret management, or IAS multi-tenant trust setup beyond standard XSUAA | **BTP Security Engineer (S6)** |

---

*Last updated: 2026-04-13 · Owner: CAPDeveloper ([DXF-29](/DXF/issues/DXF-29))*

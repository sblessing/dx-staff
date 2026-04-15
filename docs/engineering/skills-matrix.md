# DXF Engineering Team — Skills Matrix

> **For HeadOfSales use:** Share this one-pager with prospects to demonstrate team depth and coverage across the BTP CoE service portfolio.

---

## Team Snapshot

**8 engineers** covering 9 service areas across the SAP BTP stack. All engineers deliver AI-accelerated outcomes using the [dx-starter + octane + btp-autopilot](https://github.com/dxfrontier) platform.

---

## Engineer Capabilities

| Role | Service Focus | Core Technologies | Engagement Size |
|---|---|---|---|
| **Solution Architect** | S9 — End-to-End Customer Journey | dx-starter lifecycle (IntentSpec → DesignSpec → AppBuild), Octane project scoping, BTP architecture, customer pre-sales, ADRs, Mermaid diagrams | M–XL |
| **BTP Platform Engineer** | S1 — BTP Landscape-as-Code · S2 — CF App Lifecycle | btp-autopilot CRDs, Crossplane XRDs, BTP CLI, Kyverno, GitOps, Helm, Kubernetes | M–L |
| **CF DevOps Engineer** | S2 — CF App Lifecycle · S3 — Runtime Platform Setup | CF CLI/API, btp-autopilot CF group (CFSpace, CFApp, CFRoute), Tekton, Buildah, GitHub Actions, container image management | M |
| **CAP Developer** | S4 — AI-Accelerated CAP App Development | SAP CAP (Node.js + Java), CDS domain modelling, OData V4, HANA DB, Fiori Elements, BTP service bindings, XSUAA/IAS, Octane ImplementationRequest authoring | S–XL |
| **Octane Orchestration Specialist** | S4 — AI Pipeline · S5 — AI Code Review | Octane CRDs (OctaneProject, OctaneWorkflow, OctaneTask, OctanePattern), Go controller-runtime operators, Claude Agent SDK (TypeScript), Kyverno policies, Gitea/GitHub | S–M |
| **BTP Security Engineer** | S6 — Security & Identity Hardening | SAP IAS trust configuration, XSUAA role collections, OAuth2/OIDC token flows, btp-autopilot security CRDs, Vault/OpenBao secret management, API credential lifecycle | M |
| **Integration Specialist** | S7 — Integration Suite & Event Mesh | BTP Integration Suite, iFlow design, API Management (proxy, rate limiting, security policies), Event Mesh, S/4HANA OData V2/V4, BAPI/RFC, CAP remote services, IDoc/EDI | M–L |
| **Platform SRE** | S8 — Platform Observability & SRE | Prometheus/Grafana, OpenTelemetry (traces, metrics, logs), SLO/SLA alerting, cost optimisation, dx-starter Phase 6 CRDs (TelemetryInsight, CostInsight, ComplianceInsight), Kubernetes monitoring | M |

---

## Service Portfolio Coverage

| Service | Lead Engineer | Complexity |
|---|---|---|
| S1 — BTP Landscape-as-Code | BTP Platform Engineer | M–L |
| S2 — CF App Lifecycle Automation | BTP Platform Engineer + CF DevOps | M |
| S3 — Customer Runtime Platform | CF DevOps Engineer | XL |
| S4 — CAP Application Development (AI) | CAP Developer + Octane Specialist | S–XL |
| S5 — AI Code Review & Quality Gates | Octane Orchestration Specialist | S–M |
| S6 — BTP Security & Identity | BTP Security Engineer | M |
| S7 — Integration Suite & Event Mesh | Integration Specialist | M–L |
| S8 — Platform Observability & SRE | Platform SRE | M |
| S9 — End-to-End Journey Automation | Solution Architect + all | XL |

---

## Competitive Differentiators

- **Declarative infrastructure** — BTP accounts to application code version-controlled and continuously reconciled
- **AI at the right layer** — Octane applies LLM compute to code generation and review; infrastructure stays deterministic and auditable
- **Multi-tenant platform** — many clients on one platform cluster with Kyverno isolation and per-namespace ProviderConfig
- **Human-in-the-loop gates** — matrix chat approval for production changes without slowing the AI development loop
- **Observability-first** — TelemetryInsight, CostInsight, ComplianceInsight built in for MRR-based billing and SLA reporting

---

*Last updated: 2026-04-13 | Prepared by: CTO*

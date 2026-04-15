# DXF Proposal — Technical Section Template

> **Usage:** Copy this section into any client proposal. Replace `[PLACEHOLDER]` fields with engagement-specific details. The commercial and legal sections are separate.

---

## 1. Executive Summary (Technical)

[CLIENT NAME] is seeking [BRIEF DESCRIPTION OF NEED]. DXF proposes a [M/L/XL]-tier engagement delivering [PRIMARY SERVICE(S)] using our AI-accelerated BTP delivery platform — a production-proven combination of **dx-starter**, **Octane**, and **btp-autopilot**.

This engagement will deliver [PRIMARY OUTCOME] in approximately [TIMELINE] weeks.

---

## 2. Scope Statement

### Included Services

<!-- Select applicable services from the DXF portfolio and adjust descriptions to match client context -->

| # | Service | Description | Complexity |
|---|---------|-------------|------------|
| S[X] | [SERVICE NAME] | [ONE-LINE WHAT WE DELIVER] | [M/L/XL] |
| S[X] | [SERVICE NAME] | [ONE-LINE WHAT WE DELIVER] | [M/L/XL] |

**Full service portfolio reference available on request.**

### Explicit Exclusions

The following items are **out of scope** unless agreed as a change request:

- [ ] [EXCLUSION 1 — e.g. SAP S/4HANA development]
- [ ] [EXCLUSION 2 — e.g. production BTP account provisioning — client handles]
- [ ] [EXCLUSION 3 — e.g. ongoing managed operations after hypercare]

### Assumptions

| # | Assumption |
|---|------------|
| A1 | Client provides BTP global account admin credentials by Day 1 |
| A2 | Client provides GitHub repo access by Day 1 |
| A3 | Client has licensed required BTP services (list provided in Annex A) |
| A4 | Client key stakeholders are available for weekly review calls |
| A5 | [ENGAGEMENT-SPECIFIC ASSUMPTION] |

---

## 3. Solution Approach

### Platform Overview

All DXF engagements run on our unified AI delivery platform:

```
dx-starter (lifecycle orchestrator)
  Customer IntentSpec → DesignSpec → ImplementationRequest
  Kyverno auto-generates Octane CRDs
         │
         ▼
Octane (AI implementation engine)
  scaffold → architect → worker × N → integrator → refinery → verifier
  Human-in-the-loop approval before PR merge
  OctaneProject.Completed → triggers AppBuild
         │
         ▼
dx-starter Phase 4: Tekton CI/CD builds and deploys
         │
         ▼
btp-autopilot (BTP infrastructure controller)
  Declarative: Subaccount, Entitlement, ServiceInstance, CFApp, RoleCollection
  Reconciles continuously — no configuration drift
```

### How We Deliver [PRIMARY SERVICE]

<!-- Customise this section per engagement. Template below for S9 / full journey engagements -->

**Phase 0 — Intent Capture (Week 1)**
- Solution Architect conducts discovery workshop
- IntentSpec document authored in dx-starter
- DesignSpec generated and reviewed with client architects

**Phase 1 — BTP Infrastructure (Weeks 1–[X])**
- btp-autopilot CRDs authored for client BTP landscape
- Subaccounts, entitlements, service instances declared as code
- GitOps pipeline established; continuous reconciliation enabled

**Phase 2 — Application Development (Weeks [X]–[X])**
- ImplementationRequest submitted to Octane pipeline
- Octane parallel agents generate scaffold → reviewed code → PR
- Human-in-the-loop review via Matrix chat

**Phase 3 — Integration & Security (Weeks [X]–[X])**
- iFlow / Event Mesh configuration deployed [if S7]
- XSUAA / IAS / trust configuration hardened [if S6]
- API Management policies applied [if S7]

**Phase 4 — Go-Live & Observability (Week [X])**
- Full Tekton pipeline builds production artifacts
- TelemetryInsight, CostInsight dashboards enabled [if S8]
- Hypercare window begins

### Key Differentiators for This Engagement

- **Declarative infrastructure:** All BTP account config version-controlled and continuously reconciled — no manual scripting, no drift
- **AI-accelerated delivery:** Octane parallel agents compress [X]-week development to [Y] weeks
- **Auditable AI:** Every agent output reviewed before merge — human governance maintained
- **Multi-tenant isolation:** Kyverno policy engine provides hard tenant boundaries on shared platform

---

## 4. Team Composition

### Proposed Engagement Team

| Role | Services | Engagement Level | Responsibilities |
|------|----------|-----------------|------------------|
| **Solution Architect** | S9 + all | Full engagement | Customer liaison, IntentSpec/DesignSpec, architecture oversight, sprint planning, ADRs |
| **BTP Platform Engineer** | S1, S2, S6 | [Full/Partial] | btp-autopilot CRDs, BTP account config, GitOps pipeline setup |
| **CF DevOps Engineer** | S2, S3 | [Full/Partial] | CF lifecycle automation, Tekton CI/CD, container image management |
| **CAP Developer** | S4 | [Full/Partial] | SAP CAP application authoring, OData/HANA, BTP service bindings |
| **Octane Specialist** | S4, S5 | [Full/Partial] | Octane CRD authoring, AI pipeline configuration, code review automation |
| **BTP Security Engineer** | S6 | [Partial/On-demand] | XSUAA/IAS trust config, role collection design, API credential lifecycle |
| **Integration Specialist** | S7 | [Partial/On-demand] | BTP Integration Suite iFlows, API Management, S/4HANA connectivity |
| **Platform SRE** | S8 | [Partial/On-demand] | Prometheus/Grafana, OpenTelemetry pipelines, SLO alerting, cost dashboards |

> Remove roles not needed for this engagement scope.

### Roles and Responsibilities (RACI)

| Activity | Solution Architect | Engineers | Client CTO | Client Architect |
|----------|-------------------|-----------|------------|------------------|
| IntentSpec approval | A | — | R | C |
| DesignSpec approval | A | C | I | R |
| BTP access provisioning | I | R | A | C |
| Code review (PR merge) | I | R | — | C |
| UAT sign-off | I | C | A | R |
| Production deployment | R | A | I | I |

---

## 5. Delivery Timeline

### Timeline by Complexity Tier

#### Tier M — [SPECIFIC SERVICE, BOUNDED SCOPE]

| Week | Milestone |
|------|-----------|
| 1 | Environment setup, access provisioned, IntentSpec signed off |
| 2 | BTP infrastructure CRDs authored and reconciling |
| 3 | First deliverable complete, UAT begins |
| 4 | UAT closed, sign-off, hypercare begins |

#### Tier L — [MULTIPLE SERVICES OR MODERATE INTEGRATION]

| Week | Milestone |
|------|-----------|
| 1 | Kickoff, environment setup, IntentSpec |
| 2–3 | BTP infrastructure layer complete |
| 4–5 | Application or integration layer complete |
| 6 | Integration testing, UAT |
| 7 | Sign-off and go-live |
| 8 | Hypercare end, knowledge transfer |

#### Tier XL — [S9 END-TO-END OR FULL PLATFORM]

| Week | Milestone |
|------|-----------|
| 1 | Kickoff, access setup, IntentSpec workshop |
| 2–3 | DesignSpec approved; BTP landscape CRDs authored |
| 4–7 | Octane pipeline: scaffold → implement → review |
| 8–10 | Integration & security hardening |
| 11–12 | Observability, SLO baselines, cost dashboards |
| 13 | Full UAT in BTP environment |
| 14 | Production go-live |
| 15–16 | Hypercare window |

### Milestone Definitions

| Milestone | Definition |
|-----------|------------|
| IntentSpec signed off | Client approves the documented intent and success criteria |
| DesignSpec approved | Client architect reviews and approves technical design |
| Infrastructure reconciling | btp-autopilot reports all CRDs in Reconciled state |
| UAT begins | Deliverable deployed to BTP staging; client begins testing |
| Sign-off | Client countersigns delivery acceptance form |
| Hypercare end | 30-day post-go-live support window closes |

---

## 6. Risk and Assumption Log

| ID | Risk / Assumption | Likelihood | Impact | Mitigation |
|----|-------------------|------------|--------|------------|
| R1 | BTP admin credentials delayed | Medium | High | Request credentials 5 business days before kickoff; block project start if not received |
| R2 | Scope creep on S4 CAP application | High | Medium | ImplementationRequest is the change-control gate; all new features require new IR |
| R3 | Client S/4HANA RFC access blocked by internal IT | Medium | High | Engage client IT lead in kickoff; RFC credentials on critical path for S7 work |
| R4 | Octane pipeline capacity (LLM token cost) | Low | Medium | Budget buffer included; token cost monitored via CostInsight dashboard |
| R5 | Client architect availability for DesignSpec review | Medium | High | Fix 2× weekly design review slots at kickoff; async approval fallback via Paperclip |
| R6 | [ENGAGEMENT-SPECIFIC RISK] | [L/M/H] | [L/M/H] | [MITIGATION] |

### Change Request Process

Any scope change must be raised as a Paperclip issue against this engagement, assessed by Solution Architect (effort estimate), and approved by HeadOfSales (commercial) and client CTO (technical) before work begins.

---

## Annex A — Required BTP Services and Licenses

<!-- Complete this list based on selected services -->

| BTP Service | Required For | License Type |
|-------------|-------------|---------------|
| SAP BTP Kyma Runtime | S3, S4, S9 | Consumption / Subscription |
| SAP Cloud Foundry Runtime | S2, S3 | Consumption |
| SAP HANA Cloud | S4 | Subscription |
| SAP Integration Suite | S7 | Subscription |
| SAP Identity Authentication Service | S6 | Included |
| SAP Event Mesh | S7 | Consumption |
| SAP Build Work Zone | S4 (optional) | Subscription |
| Alert Notification Service | S8 | Consumption |

---

## Annex B — DXF Service Portfolio Reference

| Service | Short Description | Typical Tier |
|---------|------------------|--------------|
| S1 — BTP Landscape-as-Code | Declarative BTP account management via btp-autopilot | M–L |
| S2 — CF App Lifecycle | CF space, app, route automation | M |
| S3 — Customer Runtime Platform | Full Kubernetes runtime provisioning | XL |
| S4 — CAP Application Development | AI-accelerated full-stack CAP apps via Octane | S–XL |
| S5 — AI Code Review | Domain-specific Claude reviewers on GitHub repos | S–M |
| S6 — Security & Identity | XSUAA/IAS hardening, OAuth2/OIDC, role design | M |
| S7 — Integration Suite & Event Mesh | iFlows, API Management, S/4HANA connectivity | M–L |
| S8 — Platform Observability & SRE | Prometheus, OpenTelemetry, SLO alerting, cost visibility | M |
| S9 — End-to-End Journey | Full Phase 0–4: intent → design → build → deploy | XL |

---

*Template version: 1.0 | Last updated: 2026-04-13 | Prepared by: Solution Architect*

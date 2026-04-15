# DXF Client Onboarding Checklist

> **For HeadOfSales + Solution Architect:** Use this checklist for every new DXF engagement from first contact through Week 1 delivery.

---

## Phase 1 — Discovery Call

### Pre-Call Questionnaire (send 3 days before)

- [ ] What SAP BTP services are you currently running or planning to adopt?
- [ ] What is your current BTP account structure (global account, subaccounts, regions)?
- [ ] Do you have an existing Kubernetes platform (BTP Kyma, Azure AKS, AWS EKS, GCP GKE)?
- [ ] What are your top 3 pain points with your current BTP landscape?
- [ ] Are you running SAP S/4HANA (Cloud or On-Prem)? Version?
- [ ] Do you have an existing CI/CD platform (GitHub Actions, Tekton, Jenkins, other)?
- [ ] What is the anticipated engagement start date and budget range?
- [ ] Who are the key technical and business stakeholders on your side?
- [ ] Have you worked with a BTP partner or SI before? What went well / poorly?

### Discovery Call Agenda (60 min)

| # | Topic | Owner | Time |
|---|-------|-------|------|
| 1 | Introductions & DXF overview | HeadOfSales | 5 min |
| 2 | Client BTP landscape walkthrough | Client CTO/Architect | 15 min |
| 3 | Current pain points & goals | HeadOfSales + Solution Architect | 15 min |
| 4 | DXF service portfolio presentation | Solution Architect | 15 min |
| 5 | Fit assessment & preliminary scope | Solution Architect | 7 min |
| 6 | Next steps & scoping workshop scheduling | HeadOfSales | 3 min |

**Outputs:** Completed questionnaire, initial service fit shortlist, scoping workshop date agreed.

---

## Phase 2 — Scoping Workshop

### Pre-Workshop Checklist

- [ ] Send completed questionnaire responses to Solution Architect
- [ ] Solution Architect reviews DXF service portfolio ([DXF-2](/DXF/issues/DXF-2)) and pre-selects candidate services
- [ ] Prepare complexity tier estimate based on questionnaire (M/L/XL)
- [ ] Schedule 2-hour workshop with client CTO, Solution Architect, HeadOfSales

### Workshop Agenda (120 min)

| # | Topic | Owner | Time |
|---|-------|-------|------|
| 1 | Service selection from DXF portfolio | Solution Architect | 30 min |
| 2 | Complexity tier determination per service | Solution Architect + Client | 20 min |
| 3 | Team composition review (skills matrix walkthrough) | Solution Architect | 20 min |
| 4 | Timeline and milestone alignment | HeadOfSales | 20 min |
| 5 | Commercials (billing code, SLA, support tier) | HeadOfSales | 20 min |
| 6 | Action items and proposal timeline | HeadOfSales | 10 min |

### Service Selection Checklist

For each candidate service, confirm:

- [ ] **S1 — BTP Landscape-as-Code** — client has BTP global account + needs declarative IaC?
- [ ] **S2 — CF App Lifecycle Automation** — client runs Cloud Foundry apps?
- [ ] **S3 — Customer Runtime Platform** — client needs full Kubernetes runtime provisioning?
- [ ] **S4 — CAP Application Development** — client needs new SAP CAP applications built?
- [ ] **S5 — AI Code Review & Quality Gates** — client wants AI-powered review on their repos?
- [ ] **S6 — BTP Security & Identity Hardening** — client needs IAS/XSUAA/OAuth2 hardening?
- [ ] **S7 — Integration Suite & Event Mesh** — client integrates S/4HANA or needs BTP Integration?
- [ ] **S8 — Platform Observability & SRE** — client needs telemetry, SLO alerting, cost visibility?
- [ ] **S9 — End-to-End Journey Automation** — flagship: full Phase 0–4 lifecycle engagement?

### Complexity Tier Reference

| Tier | Scope | Typical Duration | Team Size |
|------|-------|-----------------|----------|
| **M** | Single service, bounded scope | 2–4 weeks | 1–2 engineers |
| **L** | Multiple related services, moderate integration | 4–8 weeks | 2–4 engineers |
| **XL** | Full platform or S9 end-to-end | 8–16 weeks | 4–8 engineers |

**Outputs:** Signed-off service list, complexity tier, team composition, proposal scope, billing code.

---

## Phase 3 — Kickoff Meeting

### Pre-Kickoff Checklist (Solution Architect completes)

- [ ] Proposal signed and SOW executed
- [ ] Billing code assigned to engagement
- [ ] Project created in Paperclip with goal and workspace
- [ ] Agent team assembled and assigned to engagement project
- [ ] Client Slack/Teams channel created and client contacts invited
- [ ] GitHub/Gitea repo access granted to DXF engineers
- [ ] BTP global account admin access provided to BTP Platform Engineer
- [ ] CF org/space admin access provided to CF DevOps Engineer (if S2/S3)
- [ ] S/4HANA RFC/OData credentials provided to Integration Specialist (if S7)
- [ ] IdP metadata / SAML cert provided to BTP Security Engineer (if S6)

### Kickoff Agenda (90 min)

| # | Topic | Owner | Time |
|---|-------|-------|------|
| 1 | Project overview and objectives | HeadOfSales | 10 min |
| 2 | Team introductions (DXF + client side) | Solution Architect | 10 min |
| 3 | Technical architecture overview | Solution Architect | 20 min |
| 4 | Access provisioning status review | BTP Platform Engineer | 10 min |
| 5 | Sprint 0 scope walkthrough | Solution Architect | 20 min |
| 6 | Tooling setup (Paperclip, Slack, GitHub) | Solution Architect | 10 min |
| 7 | Cadence: daily standup, weekly review | HeadOfSales | 10 min |

### Access Provisioning Checklist

- [ ] BTP global account admin credentials — Platform Engineer has access
- [ ] CF org/space credentials — CF DevOps has access
- [ ] GitHub repo collaborator rights — all engineers added
- [ ] Paperclip project access — client stakeholder added as board user
- [ ] Communication channel (Slack/Teams) — all parties joined
- [ ] VPN/network access (if on-prem S/4HANA involved)
- [ ] SAP S/4HANA RFC credentials (if Integration involved)

---

## Phase 4 — Week 1 Delivery Milestones

### Day 1–2: Environment Setup

- [ ] BTP landscape baseline audit complete (BTP Platform Engineer)
- [ ] Repo structure cloned and dx-starter scaffold initialised (Solution Architect)
- [ ] btp-autopilot operator deployed to staging cluster (BTP Platform Engineer)
- [ ] Octane operator deployed to staging cluster (Octane Specialist)
- [ ] IntentSpec drafted for first deliverable (Solution Architect + Client)

### Day 3–4: First Deliverable In Progress

- [ ] DesignSpec reviewed and approved by client architect
- [ ] ImplementationRequest submitted to Octane pipeline
- [ ] Octane Phase 0–1 (scaffold + architect agents) complete
- [ ] BTP service instances and bindings declared in btp-autopilot CRDs

### Day 5: Week 1 Review

- [ ] Week 1 review meeting held with client stakeholders
- [ ] Sprint 0 deliverable demo (live preview environment)
- [ ] Sprint 1 scope confirmed
- [ ] Issues and risks logged in Paperclip
- [ ] Weekly status report sent to HeadOfSales

---

## Phase 5 — Handoff and Sign-Off Protocol

### Delivery Completion Checklist

- [ ] All acceptance criteria from SOW verified
- [ ] Integration tests passing in client BTP environment
- [ ] Observability dashboards delivered (if S8 in scope)
- [ ] Security hardening report delivered (if S6 in scope)
- [ ] Knowledge transfer session conducted (client engineers can operate the platform)
- [ ] Documentation package delivered (architecture diagrams, runbooks, ADRs)
- [ ] Paperclip project issues resolved or handed over

### Sign-Off Protocol

1. **UAT period:** Client has 5 business days to raise defects
2. **Defect triage:** Solution Architect reviews — classify as in-scope fix or change request
3. **Final handoff call:** 60-min walkthrough of all deliverables with client CTO
4. **Sign-off document:** Client countersigns delivery acceptance
5. **Post-delivery support:** 30-day hypercare window (defined in SOW)
6. **Retention opportunity:** HeadOfSales schedules expansion conversation at Day 30

### Post-Engagement

- [ ] Case study drafted (HeadOfSales)
- [ ] Skills matrix updated if new capabilities demonstrated (CTO)
- [ ] Retrospective held internally (Solution Architect facilitates)
- [ ] Engagement runbook updated based on lessons learned ([DXF-27](/DXF/issues/DXF-27))

---

*Last updated: 2026-04-13 | Prepared by: Solution Architect*

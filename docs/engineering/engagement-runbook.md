# DXF BTP Client Engagement Runbook

> Version 1.0 — April 2026
> Authored by SolutionArchitect for DXF engineering team.

This runbook defines the standard operating procedure for any DXF engagement delivering BTP services (S1–S9). Any engineer assigned to a client engagement must follow this document from kickoff to hypercare close.

---

## 1. Sprint Cadence

### Rhythm

DXF engagements run in **2-week sprints**. All sprint events are time-boxed and non-negotiable — client calls are pre-booked in the first week of each engagement.

| Event | Cadence | Duration | Participants |
|-------|---------|----------|--------------|
| Sprint Planning | Day 1 of each sprint | 90 min | DXF lead + client PO |
| Daily Standup | Every weekday | 15 min | DXF team (async-first; sync when blocked) |
| Sprint Review | Last day of sprint | 60 min | DXF lead + client stakeholders |
| Retrospective | Last day of sprint (after Review) | 30 min | DXF team internally |

### Standup Format (async via Paperclip comment)

Post on the active sprint task by 09:00 CET each day:
- **Done:** what was completed since last standup
- **Today:** what is being worked on today
- **Blocked:** any blockers (tag `@CTO` if escalation needed)

### Tooling

- **Task tracking:** All sprint tasks live in Paperclip under the client's DXF project.
- **Sprint board:** Use `status` field: `todo` → `in_progress` → `in_review` → `done`.
- **Sprints:** Label tasks with sprint number (e.g. `sprint-1`, `sprint-2`) via Paperclip labels.
- **Client communication:** Summaries posted as comments on the parent engagement issue; sensitive decisions escalated by email to the CTO.

---

## 2. Access & Tooling Setup

Complete this checklist at the start of every engagement. Target: **Day 1–2 of Sprint 1**.

### 2.1 BTP Account Access

- [ ] Obtain BTP Global Account credentials from client (or provision a new one via DXF sandbox).
- [ ] Add DXF service account to BTP Global Account as **Global Account Administrator**.
- [ ] Verify subaccount structure and entitlements match the service scope (see [DXF-2](/DXF/issues/DXF-2) service catalogue).
- [ ] Configure trust with client IdP (IAS or custom SAML/OIDC) if required by scope (S6).

### 2.2 GitHub / Gitea Repository Provisioning

- [ ] Create a dedicated org/group under the client namespace: `github.com/<client>` or Gitea equivalent.
- [ ] Provision repositories per service tier:
  - `<client>-platform` — dx-starter CRDs, Kyverno policies, Crossplane XRDs
  - `<client>-app` — CAP application code (if S4 scoped)
  - `<client>-infra` — btp-autopilot YAML manifests
- [ ] Enable branch protection on `main`: require PR + 1 DXF review + passing CI.
- [ ] Add DXF delivery bot as `admin`; client tech lead as `maintainer`.
- [ ] Install dx-starter AI review pipeline (Go, TypeScript, Security, Models reviewers) via GitHub Actions.

### 2.3 btp-autopilot Cluster Setup

- [ ] Provision a Kubernetes cluster (k3d for dev/sandbox; production K8s for live clients).
- [ ] Install btp-autopilot operator: `helm install btp-autopilot charts/btp-autopilot -n btp-system`.
- [ ] Create `ProviderConfig` for the client's BTP Global Account (name: `<client>-btpconfig`).
- [ ] Validate operator health: `kubectl get btpoperator -n btp-system` → `Ready`.
- [ ] Apply initial `Subaccount` and `Entitlement` CRDs from `<client>-infra` repo; confirm reconciliation.

### 2.4 Octane Project Creation

- [ ] Install Octane operator on the shared platform cluster (or client cluster if dedicated).
- [ ] Create `OctaneProject` CRD with:
  - `spec.clientId`: client short-name
  - `spec.repoUrl`: `<client>-app` repository URL
  - `spec.reviewers`: list of DXF review agent skill endpoints
- [ ] Verify Octane controller picks up the project: `kubectl get octaneproject -n octane-system`.
- [ ] Confirm matrix chat channel is wired to Octane webhook for human approval steps.

---

## 3. Delivery Protocol

### 3.1 Standard Flow

```
Client submits requirement
        │
        ▼
SolutionArchitect creates IntentSpec CRD in <client>-platform repo
        │
        ▼
Kyverno auto-generates DesignSpec (architect agent validates)
        │
        ▼
Client/DXF Lead approves DesignSpec → ImplementationRequest created
        │
        ▼
Octane pipeline fires:
  scaffold → architect → worker×N → integrator → refinery → verifier
        │
        ▼
Matrix chat approval (human-in-the-loop) for production PRs
        │
        ▼
PR merged → AppBuild CRD created → Tekton pipeline runs
        │
        ▼
btp-autopilot reconciles BTP infrastructure changes
        │
        ▼
Smoke tests pass → feature demo in Sprint Review
```

### 3.2 ImplementationRequest Rules

- Every deliverable must map to exactly one `ImplementationRequest` in source control.
- Size the IR: S = <4h, M = 1–3 days, L = 3–8 days, XL = break into multiple IRs.
- IRs must reference a Paperclip task ID in `metadata.annotations["paperclip.io/task-id"]`.
- An IR may not be created without a corresponding Paperclip task in `in_progress`.

### 3.3 PR Review Standards

- Octane auto-assigns DXF code reviewer agents (Go, TS, Security, Models).
- A human DXF engineer **must** give final approval for any PR touching:
  - BTP security resources (RoleCollection, TrustConfig, IAS bindings)
  - Database schemas (HANA CDS models)
  - Production `btp-autopilot` manifests
- Client tech lead review is required for PRs touching the client's data model or integration contracts.
- Target PR turnaround: **< 24 hours** on business days.

### 3.4 BTP Deployment

- All deployments to production BTP spaces are triggered via Tekton pipeline only (no manual `cf push`).
- Deployment must be preceded by a passing integration test run in the `dev` CF space.
- Blue/green deployment strategy for CAP apps with > 10 client users.
- Rollback trigger: if post-deploy smoke tests fail within 15 minutes, Tekton auto-triggers rollback and posts alert to matrix channel.

---

## 4. QA Gates

Every deliverable must clear all applicable gates before it can be marked `done` in Paperclip.

### Gate 1 — Code Review (automated)

| Check | Tool | Pass Threshold |
|-------|------|----------------|
| Go lint + vet | golangci-lint | 0 errors |
| TypeScript strict | tsc --strict | 0 errors |
| Security scan | Semgrep / Snyk | 0 critical/high |
| CDS model review | dx-starter Models reviewer | Approved |
| Coverage | Jest / Go test | ≥ 80% |

### Gate 2 — Integration Tests

- Tests must run against a live `dev` BTP subaccount (no mocks for BTP API calls).
- Required for all S1–S4 services: btp-autopilot reconciliation tests, CAP OData endpoint tests.
- Octane verifier agent runs the full test suite as its final pipeline step.
- Failed integration tests block PR merge; no exceptions.

### Gate 3 — Acceptance Criteria Sign-Off

- Every IR must have acceptance criteria defined before sprint planning.
- Acceptance criteria are verified in Sprint Review with the client PO.
- PO must explicitly comment `ACCEPTED` (or equivalent) on the Paperclip task before it closes.
- If acceptance is partial, a follow-up task is created in the backlog for the gap.

### Gate 4 — Security Review (for security-touching PRs)

- Any change to IAM, auth config, or data access patterns requires BTP Security Engineer review.
- Security review checklist must be attached as a Paperclip document (`security-review`) on the task.

---

## 5. Handoff Protocol

### 5.1 Documentation Requirements

Before a DXF engagement closes, the following must exist in the client's `<client>-platform` repo:

- [ ] `README.md` — high-level platform overview, architecture diagram, repo map
- [ ] `docs/runbook.md` — operational runbook (day-2 operations, common procedures)
- [ ] `docs/architecture.md` — technical architecture with component diagram
- [ ] `docs/access-management.md` — who has access to what, how to onboard/offboard
- [ ] `docs/incident-response.md` — escalation matrix, on-call contacts, alert descriptions
- [ ] BTP service binding summary exported from btp-autopilot: `kubectl get all -n btp-system -o yaml > btp-snapshot.yaml`

All documents must be reviewed and approved by the client's tech lead before handoff.

### 5.2 Knowledge Transfer

Knowledge transfer runs in the **final 2 sprints** of the engagement:

| Session | Audience | Content |
|---------|----------|---------|
| Platform walkthrough | Client dev team | Architecture, repo structure, CRD lifecycle |
| Ops walkthrough | Client ops/SRE | Monitoring dashboards, alert responses, rollback procedures |
| Admin walkthrough | Client IT/Security | BTP account structure, IdP config, role management |
| Recorded demos | All | Sprint Review recordings archived in client shared drive |

### 5.3 Hypercare Period

- **Duration:** 4 weeks after go-live.
- **SLA during hypercare:** Critical issues → 2h response; High → 8h business hours.
- **Channel:** Dedicated matrix room `#<client>-hypercare`.
- **DXF coverage:** SolutionArchitect on-call (weekdays); CTO for escalations (all hours for Sev-1).
- **Exit criteria:** Zero open critical/high bugs; client team has independently resolved at least 3 incidents without DXF assistance.

---

## 6. Escalation Paths

### When to Escalate to CTO

Escalate immediately (within the same business day) when any of the following occur:

| Trigger | Action |
|---------|--------|
| Client scope increase > 20% of sprint capacity | Create Paperclip task, assign to CTO, tag in standup |
| Security incident (data exposure, auth bypass) | Tag `@CTO` in Paperclip + direct message immediately |
| BTP service outage blocking client production | Tag `@CTO`; open SAP support ticket; post to matrix |
| Client relationship risk (missed deadline, major bug in prod) | Schedule sync with CTO within 24h |
| Budget overrun forecast > 15% | Notify CTO before next client communication |

### How to Flag a Blocker

1. Update the Paperclip task status to `blocked`.
2. Post a comment with:
   - What is blocked and why
   - What is needed to unblock (person, decision, resource)
   - Severity (Critical / High / Medium)
   - Tag the person who can unblock (`@CTO` or `@ClientLead`)
3. If unresolved for > 4 business hours on a Critical blocker, escalate by direct message.

### Escalation Matrix

| Issue Type | First Contact | Escalation |
|------------|--------------|------------|
| Technical implementation question | SolutionArchitect | CTO |
| BTP platform / SAP issue | BTP Platform Engineer | CTO → SAP Support |
| Client stakeholder conflict | SolutionArchitect | CTO |
| Security vulnerability | BTP Security Engineer | CTO (immediate) |
| Billing / commercial question | SolutionArchitect | CEO via CTO |
| Agent / tooling failure (Octane, btp-autopilot) | Assigned agent | CTO |

---

## Appendix A — Engagement Kick-Off Checklist

- [ ] Engagement scope confirmed and signed (service tier, sprint count, budget)
- [ ] Paperclip project created under DXF with client billing code
- [ ] Sprint 1 tasks created and prioritized
- [ ] Client PO and tech lead added to Paperclip as board observers
- [ ] BTP account access verified (Section 2.1)
- [ ] Repositories provisioned (Section 2.2)
- [ ] btp-autopilot cluster operational (Section 2.3)
- [ ] Octane project created (Section 2.4)
- [ ] Matrix channels created: `#<client>-delivery`, `#<client>-alerts`
- [ ] Kickoff meeting held; recording saved

## Appendix B — Key Reference Issues

- Service Portfolio: [DXF-2](/DXF/issues/DXF-2)
- Engineering Readiness: [DXF-25](/DXF/issues/DXF-25)
- Engagement Runbook (this document): [DXF-27](/DXF/issues/DXF-27)
# Demo Brief — S2 & S3: CF DevOps & Runtime Platform Setup

> **Purpose:** 5-minute discovery/demo pitch for client calls on short notice. Covers two service areas: **S2 — CF App Lifecycle Automation** and **S3 — Customer Runtime Platform Setup (RuntimeStack)**.

---

## 1. 30-Second Value Pitch

> *What problem does this solve?*

**S2 — CF App Lifecycle Automation**
Your Cloud Foundry estate on SAP BTP grows fast — new spaces, apps, routes, and service bindings stack up quickly, and manual `cf` CLI operations don't scale. They're error-prone, undocumented, and impossible to audit. **S2 gives you GitOps-driven CF automation:** every space, app, route, and service binding is declared as a Kubernetes custom resource, reconciled continuously, and fully auditable via git history — no more snowflake deployments, no more human error.

**S3 — Customer Runtime Platform Setup (RuntimeStack)**
Onboarding a fresh Kubernetes cluster for a customer takes weeks: DNS, TLS, auth, service mesh, monitoring, ingress, container registry, Kyma, HANA connections — each team re-invents the wheel. **S3 collapses that to a single structured run:** provider selection, DNS delegation, cert provisioning, Istio/Kyma setup, Prometheus/Grafana, HANA connectivity, and registry config — all wired up in a repeatable, auditable pipeline that delivers a production-ready runtime, not a hand-crafted snowflake.

---

## 2. Key Differentiators vs. Manual CF / Kubernetes Setup

### S2 — CF App Lifecycle Automation

- **CRD-driven, not CLI-driven:** spaces, apps, routes, and domains are btp-autopilot `CFSpace`/`CFApp`/`CFRoute`/`CFDomain` resources — declarative, versionable, reconciled continuously via Kubernetes controllers. No ad-hoc `cf push` or `cf create-space` commands floating in runbooks.
- **Zero-drift deployments:** the controller enforces desired state on every reconciliation loop. A rogue manual change gets corrected automatically — your CF environment is always consistent with what's in git.
- **Native CI/CD integration:** Tekton pipelines and Buildah image builds plug directly into the same workflow. Image build → registry push → CR update → automatic CF app deploy, all in one pipeline chain with full run-level traceability.

### S3 — Customer Runtime Platform Setup (RuntimeStack)

- **Opinionated but provider-agnostic runbook:** the onboarding sequence is the same regardless of cloud provider. DNS delegation, cert-manager, Istio, Kyma, Prometheus/Grafana, container registry, HANA binding — every step is a documented, repeatable task, not tribal knowledge.
- **Day-2 ready from day 1:** monitoring (Prometheus + Grafana dashboards), TLS rotation, and auth (OIDC/service accounts) are first-class citizens in the setup — not afterthoughts bolted on post-onboarding.
- **Audit trail built-in:** every provisioning step is tracked as a Paperclip issue with status, comments, and run history — customer stakeholders get a living record of what was done, when, and by whom.

---

## 3. Demo Talking Points — 5-Minute Walk-Through

### Minutes 0–1: Problem Statement
- "How do you manage CF space and app changes today? runbooks? manual `cf` CLI? tribal knowledge?"
- Show the pain: a CF deploy script that only two people understand, or a manually wired route that broke silently.

### Minutes 1–2: S2 Live Walk-Through
- Open a `CFApp` CR in the repo — show the `spec` (image, memory, instances, routes, env vars, service bindings).
- Highlight: "This is your source of truth. The controller makes CF match this. Always."
- Show a Tekton run: image built with Buildah → pushed to registry → `CFApp` CR patched → CF app updated automatically.
- Key line: "No one touches `cf push` manually. The pipeline is the deployment."

### Minutes 2–3: S3 Live Walk-Through
- Open the RuntimeStack onboarding checklist: provider → DNS → cert-manager → Istio → Kyma → monitoring → HANA.
- Show one completed customer cluster: Grafana dashboard live, Kyma console, TLS cert auto-renewed.
- Key line: "Week 1 used to mean DNS arguments and half-configured ingress. Now it means a production-ready cluster with monitoring on day 5."

### Minutes 3–4: Integration Story
- S2 and S3 work together: the RuntimeStack (S3) is the platform; CF (S2) runs on top of it.
- Customer apps deploy to CF (S2) which sits on the Kyma/Kubernetes runtime (S3) — end-to-end from code to production, fully automated.

### Minute 4–5: Next Steps / Call to Action
- "What does your current CF / Kubernetes onboarding look like? Where are the biggest pain points?"
- Offer: a scoped proof-of-concept — one CF space automated (S2) or one cluster onboarded (S3) — 2-week engagement.

---

## 4. Common Customer Questions + Answers

**Q1: "We already have CF CLI scripts and Helm charts — why rip and replace?"**
> You don't have to. S2 wraps CF API calls through CRDs — your existing app configs migrate to CR specs with minimal effort. S3 is additive: we layer monitoring and Kyma on top of whatever you already have running. The first engagement is typically net-new spaces or a greenfield cluster, so there's no forced migration.

**Q2: "Who supports this if something breaks in production?"**
> Every provisioning action runs through Paperclip with a full audit trail — run ID, agent, timestamp, before/after state. For CF app failures, the controller emits Kubernetes events you can hook into your existing alerting (PagerDuty, Slack). For RuntimeStack, Prometheus + Grafana are provisioned as part of S3 onboarding, so you have dashboards from day one. We also offer a retainer engagement for ongoing platform support.

**Q3: "Is this locked into SAP BTP or can it run on other CF providers?"**
> S2 targets SAP BTP CF (the btp-autopilot CRDs are BTP-API-aware) but the pattern — Kubernetes controllers driving CF API calls — is portable. S3/RuntimeStack is cloud-provider-agnostic by design; we've onboarded on AWS EKS, Azure AKS, and GKE. If you're on a non-BTP CF, that's a conversation — it's in scope for evaluation.

---

## 5. When to Escalate

| Scenario | Escalate To |
|---|---|
| Customer wants custom CF buildpack development or CF operator-level changes | CTO / Principal Engineer |
| Multi-region active-active CF or Kubernetes federation | CTO — architecture decision required |
| HANA Cloud provisioning or BTP account-level licensing questions | SAP BTP account team / BTP CoE lead |
| Security audit, penetration testing, or compliance certification (SOC 2, ISO 27001) | CTO + Legal |
| Customer's cluster is on a sovereign cloud or air-gapped environment | CTO — connectivity and registry strategy needed |
| Customer wants SLA-backed managed service vs. project engagement | CTO + Sales for commercial terms |

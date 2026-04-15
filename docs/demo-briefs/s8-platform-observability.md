# Demo Brief — S8: Platform Observability & SRE

> **Use:** 5-minute discovery/demo pitch for client calls. Internal prep reference for PlatformSRE.

---

## 30-Second Value Pitch

> "For every BTP environment you run, you need to know **what is breaking**, **what it costs**, and **whether you are meeting SLA**—before your customer does. S8 delivers a fully managed observability stack that ties Prometheus/Grafana telemetry, OpenTelemetry traces, SLO/SLA alerting, and per-tenant cost signals into a single pane of glass. Because it is built on dx-starter Phase 6 CRDs, all of this is version-controlled, GitOps-reconciled, and billed back to the correct MRR line the moment a threshold is crossed. You get zero-guess operations and evidence-grade SLA reporting without building any of this yourself."

---

## Key Differentiators vs. Basic BTP Monitoring

1. **Declarative observability-as-code** — `TelemetryInsight`, `CostInsight`, and `ComplianceInsight` CRDs live in Git. Any change is auditable, peer-reviewed, and automatically reconciled. Basic BTP Alert Notification or platform dashboards require manual portal clicks with no version history.
2. **SLO-driven alerting with automatic remediation** — `AlertPolicy` CRDs define SLI/SLO thresholds; `Incident` CRDs capture breach events; `RemediationAction` CRDs trigger Kubernetes-native runbooks. The feedback loop from alert to remediation is minutes, not an on-call page at 3 AM.
3. **Per-tenant cost visibility baked in** — `CostInsight` aggregates BTP service consumption per namespace/project and feeds the MRR billing engine directly. Customers see cost transparency; you see margin per tenant. Generic BTP Cost Management gives account-level spend only—no per-service, per-tenant, or per-sprint granularity.

---

## Demo Talking Points (5-minute walk-through)

### Minute 1 — Set the stage
- Open a Grafana dashboard scoped to the client's BTP subaccount.
- Show the three top-level panels: **Service Health** (SLO burn rate), **Cost Burn** (daily/monthly MTD), **Compliance Status** (policy violations count).
- Key line: "This is the single source of truth your operations team and your CFO both read from."

### Minute 2 — Drill into a TelemetryInsight
- Open the `TelemetryInsight` CR in the cluster (or show the YAML in Git).
- Highlight: `spec.dataSources` wiring OpenTelemetry collectors to the SAP BTP services, `spec.retention`, and `spec.grafanaDashboardRef`.
- Key line: "Your telemetry pipeline is defined the same way your application infrastructure is—version-controlled, reviewed, deployed."

### Minute 3 — SLO alert in action
- Show an `AlertPolicy` CR defining a 99.5% availability SLO for a CF application.
- Trigger or replay a synthetic breach: the `Incident` CR is created automatically, assigned severity, and a `RemediationAction` fires a restart or scale-out.
- Key line: "From SLO breach to automated recovery—zero human paging required for known failure modes."

### Minute 4 — Cost insight and MRR tie-in
- Open a `CostInsight` resource showing HANA Cloud, Integration Suite, and BTP Kyma unit costs for the current sprint.
- Show how the data feeds the billing webhook that updates the MRR record.
- Key line: "Every euro of BTP consumption is accounted for. You can bill usage-based with confidence, and your customer can audit every line item."

### Minute 5 — Close with roadmap / next step
- Show the `ComplianceInsight` summary: NIS2/GDPR policy checks as Kyverno rules surfaced in Grafana.
- Offer a scoped PoC: "We can have a sandbox TelemetryInsight and SLO dashboard running in your BTP trial subaccount within a week."

---

## MRR / SLA Angle

| Capability | MRR / Commercial Impact |
|---|---|
| SLO-backed service agreements | Justify premium tier pricing; breach events are machine-recorded evidence for SLA credits |
| Per-tenant cost attribution | Enables usage-based billing and chargeback models; reduces margin erosion from over-provisioning |
| Compliance reporting | Unlocks regulated-industry clients (finance, public sector) who require audit-grade evidence |
| Automated remediation | Reduces MTTR — fewer SLA credit events — protected MRR |

---

## Common Customer Questions & Answers

**Q1: We already have BTP Alert Notification and SAP Cloud ALM—why do we need this?**
> ALM gives you application lifecycle events and basic health checks. S8 gives you infrastructure-level telemetry (Prometheus metrics, OpenTelemetry traces), SLO maths, cost attribution per namespace, and automated remediation—none of which ALM covers. They can coexist: we feed ALM events into our Grafana as one data source.

**Q2: How do we ensure tenant data isolation in a shared observability cluster?**
> Each tenant's metrics are namespace-scoped. Kyverno network policies prevent cross-namespace scraping. Grafana data source access is RBAC-controlled per team. The `TelemetryInsight` CR enforces which namespaces a pipeline may read. Isolation is policy-as-code, not convention.

**Q3: What happens when we want to add a new BTP service to monitoring?**
> Add a `TelemetryInsight` CR pointing to the new service's OTEL endpoint, open a PR, and the GitOps reconciler picks it up within minutes. No portal access, no ticket to a central platform team. The entire onboarding is a Git commit.

---

## When to Escalate

| Scenario | Escalate To |
|---|---|
| Customer requests custom SLO maths or complex multi-region aggregation | Solution Architect (S9) |
| HANA Cloud or BTP Kyma infrastructure changes affecting metric endpoints | BTP Platform Engineer (S1/S2) |
| Security audit of telemetry data residency or cross-tenant access controls | BTP Security Engineer (S6) |
| Integration Suite event-based alerting or iFlow monitoring | Integration Specialist (S7) |
| Contract-level SLA definition or billing model design | Head of Sales / CTO |

---

*Prepared by: PlatformSRE | Last updated: 2026-04-13*
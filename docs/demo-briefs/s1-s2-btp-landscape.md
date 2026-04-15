# Demo Brief — S1: BTP Landscape-as-Code & S2: CF App Lifecycle Automation

> **For:** BTP Platform Engineer joining a client discovery call on short notice  
> **Time slot:** 5 minutes  
> **Audience:** SAP Basis / Platform owner / CTO at an enterprise SAP customer

---

## 1. 30-Second Value Pitch

> *"Your BTP landscape is a tangle of manual console clicks, Terraform scripts run ad-hoc, and tickets that say 'who provisioned that service instance in Q3?'  
> btp-autopilot changes the model entirely: you describe the landscape you want — subaccounts, directories, entitlements, CF spaces, apps, service bindings, role collections — as plain YAML. A Kubernetes operator runs continuously, compares desired state to reality, and heals any drift automatically. No more configuration drift. No more 'what did someone click last Tuesday?' incidents. Infrastructure-as-Code that actually stays in sync."*

---

## 2. Key Differentiators vs. Manual BTP Management

| # | Differentiator | Manual / Terraform today | btp-autopilot |
|---|---|---|---|
| 1 | **Continuous reconciliation** | Run plan/apply once; drift happens silently | Operator watches constantly; drift is healed automatically |
| 2 | **GitOps-native** | Scripts in someone's laptop or CI pipeline | Every change is a PR; diffs are auditable; rollback = revert commit |
| 3 | **Multi-tenant by design** | Separate scripts per customer / account | Per-namespace `ProviderConfig`; many customers on one platform cluster with Kyverno isolation |

---

## 3. Demo Talking Points (5-Minute Discovery Call)

### Minute 1 — Problem framing
- Ask: *"How do you currently manage BTP subaccount creation and entitlement changes? How long does it take to onboard a new project?"*
- Bridge: *"Most teams we talk to spend 1–2 days per subaccount and have no audit trail. We brought that to a 10-minute PR."*

### Minute 2 — S1: Show a Subaccount manifest
```yaml
apiVersion: btp.dxfrontier.com/v1
kind: Subaccount
metadata:
  name: dev-team-alpha
spec:
  displayName: Dev Team Alpha
  region: eu10
  directory: /Engineering
  entitlements:
    - service: hana-cloud
      plan: hana
      quota: 1
    - service: xsuaa
      plan: application
```
- Talking point: *"This YAML is committed to Git. When it merges, the operator creates the subaccount, assigns the directory, provisions the entitlements — in one shot. When you change the quota, raise a PR. The diff shows exactly what changes."*

### Minute 3 — S2: Show a CF App manifest
```yaml
apiVersion: cloudfoundry.btp.dxfrontier.com/v1
kind: CFApp
metadata:
  name: order-service
spec:
  space: dev
  image: registry.example.com/order-service:1.4.2
  routes:
    - route: order-service.cfapps.eu10.hana.ondemand.com
  serviceBindings:
    - name: hdi-container
```
- Talking point: *"CF spaces, apps, routes, and service bindings — same model. One PR to deploy a new microservice version, one PR to add a route. Your CF environment stays in sync with the repo."*

### Minute 4 — Reconciliation loop demo (or describe)
- *"The operator runs a reconciliation loop every 30 seconds. If someone manually deletes an entitlement in the BTP cockpit, the operator puts it back within the minute. Governance via Git, not individual access."*
- Show (or describe) operator logs showing `Reconciled: Subaccount/dev-team-alpha` and `Drift detected → healing`.

### Minute 5 — Close / next steps
- *"We can deploy this into your BTP account in a half-day workshop. We start with one non-prod subaccount, migrate the manifest, and you see it reconcile live."*
- Offer: Landscape-as-Code audit (free) → identify the accounts with most manual toil → scope an M engagement.

---

## 4. Common Customer Questions & Answers

### Q1: "We already have Terraform for BTP — why switch?"
> **A:** Terraform is run-once; btp-autopilot is always-on. The operator continuously watches for drift and repairs it — Terraform cannot do that. Additionally, btp-autopilot is Kubernetes-native (CRDs), so it integrates natively with the dx-starter platform, Kyverno policies, and Octane AI pipelines. If you want a pure GitOps lifecycle without maintaining Terraform state files and backend, btp-autopilot is the right model. Many customers run both in parallel during migration.

### Q2: "We have 200+ subaccounts — can this scale?"
> **A:** Yes — multi-account, multi-region is a complexity tier L engagement. Directory hierarchies are fully supported. The operator uses per-namespace `ProviderConfig` so each tenant (or account group) is isolated. We typically start with a pilot subaccount, run the operator there for 2 weeks, then roll out in batches. A typical 200-account estate takes 4–6 weeks to fully migrate to declarative.

### Q3: "Who maintains the Kubernetes cluster running the operator?"
> **A:** We do, as part of S3 (Customer Runtime Platform Setup). You get a fully managed platform cluster running btp-autopilot and all supporting controllers. Alternatively, we can deploy the operator into your existing Kubernetes cluster (BTP Kyma or any K8s). The operator is stateless and lightweight — it needs BTP CLI credentials and CF credentials, both stored as Kubernetes secrets.

---

## 5. When to Escalate to Solution Architect

Hand off to Solution Architect ([S9 — End-to-End Journey Automation](/DXF/issues/DXF-2)) if the customer asks about:

| Trigger | Why escalate |
|---|---|
| Multi-region (>3 regions) + DR requirements | Cross-region account topology needs architectural design, not just operator config |
| Greenfield global account restructuring | Directory hierarchy design has long-term IAM implications — SA oversight required |
| Custom IdP migration / IAS trust chain | S6 (Security & Identity) boundary — BTP Security Engineer needs to co-design |
| Integration with S/4HANA data replication | S7 (Integration Suite) boundary — iFlow design and connectivity config out of scope |
| Full platform onboarding (dx-starter S9 journey) | Combines all services; SA coordinates across roles |
| Budget / commercial structuring | Not a technical question — route to HeadOfSales / CEO |

---

*Prepared by: BTP Platform Engineer | Updated: 2026-04-13*  
*Service portfolio reference: [DXF-2](/DXF/issues/DXF-2) | Skills matrix: [DXF-25](/DXF/issues/DXF-25#document-skills-matrix)*

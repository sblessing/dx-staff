# Demo Brief — S6: BTP Security & Identity Hardening

> **Use this brief to join any enterprise client call on 5 minutes notice.**
> Service area: Role collection design, trust configuration with custom IdPs, IAS integration, API credential management, XSUAA/IAS migration — all delivered declaratively via the btp-autopilot security operator.

---

## 1. 30-Second Value Pitch

> *"Every enterprise BTP tenant has the same hidden liability: identity sprawl. Role collections created by hand, credentials stored in spreadsheets, trust configs that nobody can explain six months later. We fix that permanently. With DXF's BTP Security & Identity Hardening service, your entire identity and access posture becomes a version-controlled YAML file — deployed, audited, and continuously reconciled by a Kubernetes operator. One pull request to add a role collection; one pull request to revoke a credential; full history forever. It's the difference between 'I think we have that permission somewhere' and 'here's the Git diff that added it.'"*

---

## 2. Key Differentiators vs. Manual Security Configuration

- **Declarative, version-controlled identity** — role collections, trust configurations, and API credentials are defined as Kubernetes CRDs (`RoleCollection`, `TrustConfiguration`, `Role`, `APICredential`) and reconciled continuously by the btp-autopilot operator. No more drift between what is documented and what is configured; the YAML *is* the source of truth.

- **Audit trail at zero extra cost** — because every change is a Git commit, you get a complete, tamper-evident history of who changed what permission and when — directly satisfying auditor requests for ISO 27001 access-review evidence and SOC 2 CC6.3 change evidence. Manual portals produce no such artefact by default.

- **IAS-first, XSUAA migration path included** — we design the role model against SAP Identity Authentication Service from day one (the direction SAP is pushing) while providing a tested migration runbook for customers still on XSUAA. Customers get future-proof identity architecture without a painful cut-over weekend.

---

## 3. Demo Talking Points (5-Minute Walk-Through)

Choose **either** track based on the customer's most pressing pain point:

### Track A — IAS Trust Configuration (3 min walk-through + 2 min Q&A)

1. **(0:00–0:45) Show the problem** — open a BTP cockpit, navigate to Trust Configuration. Point out the manual steps: download SAML metadata, upload to IAS, configure subject name identifier, enable social logins, set propagation rules. Ask: "How do you know this is still correct after 12 months?"

2. **(0:45–2:00) Show the solution** — open the btp-autopilot `TrustConfiguration` CRD YAML:
   ```yaml
   apiVersion: security.btp.dxfrontier.com/v1alpha1
   kind: TrustConfiguration
   metadata:
     name: acme-ias-trust
   spec:
     subaccountRef: acme-prod
     identityProvider: accounts.acme.ondemand.com
     domainHint: acme.com
     statusSetActiveOnly: true
   ```
   Explain: "This is everything. We apply this, the operator calls the BTP API, done. We commit this next to the app code."

3. **(2:00–3:30) Show reconciliation** — simulate a manual change in the cockpit, then `kubectl apply` the manifest again. The operator reconciles back. "Configuration drift? Not possible."

4. **(3:30–5:00) Compliance angle** — show the `git log` for the trust config file. "This is your auditor's evidence pack. Who enabled this trust? Here's the commit. Who approved the PR? Here's the review. When? Here's the timestamp."

### Track B — Role Collection Design (3 min walk-through + 2 min Q&A)

1. **(0:00–0:45) Show the problem** — typical enterprise BTP has 50–200 role collections, assembled by hand, with overlapping scopes, stale templates, and no documented owner. SOX/GDPR audits become a fire drill.

2. **(0:45–2:00) Show the YAML model:**
   ```yaml
   apiVersion: security.btp.dxfrontier.com/v1alpha1
   kind: RoleCollection
   metadata:
     name: cap-app-developer
   spec:
     subaccountRef: acme-prod
     description: Developer access to CAP services in production
     roles:
       - name: CAP_Developer
         roleTemplateRef: cap-template
       - name: Viewer
         roleTemplateRef: launchpad-viewer
     users: []
     groups:
       - origin: acme-ias
         name: btp-developers
   ```
   Walk through each field — role templates, group-based assignment (no individual user coupling), IAS origin.

3. **(2:00–3:30) ABAC preview** — mention that we layer attribute-based access on top: IAS custom attributes flow through OIDC claims → XSUAA scope mappings → CAP @restrict annotations. Same declarative, auditable model.

4. **(3:30–5:00) Migration story** — "If you're on XSUAA today, we run a discovery scan, generate the equivalent CRD manifest, run them in parallel, then cut over. No weekend downtime."

---

## 4. Compliance Angles

| Framework | Relevant Controls | How S6 Addresses It |
|-----------|------------------|--------------------|
| **GDPR** | Art. 25 (Data Protection by Design), Art. 32 (Security of processing) | Minimal privilege by design via declarative role templates; automated removal of stale permissions on group membership changes |
| **ISO 27001** | A.9.2 (User access management), A.9.3 (User responsibilities), A.12.4 (Logging & monitoring) | Git history = access review artefact; operator reconciliation log = monitoring evidence; PR workflow = access approval record |
| **SOC 2 (Trust Services)** | CC6.1 (Logical access), CC6.2 (New access provisioning), CC6.3 (Access modification/removal), CC7.2 (Monitoring) | All four controls evidenced by the same Git + Kubernetes audit trail with zero additional tooling |

**Key message for compliance-aware buyers:** *"We do not add a compliance dashboard on top of a broken manual process. We make the correct process the only process, and compliance evidence is a by-product."*

---

## 5. Common Customer Questions + Answers

### Q1: "We already have an internal security team managing BTP roles — why would we pay for this?"

> **A:** Your team is almost certainly spending 2–4 hours per access-review cycle reconstructing what is in the cockpit because there is no authoritative source of truth. We hand them a Git repo that *is* the source of truth, a pipeline that enforces it, and a runbook for handling exceptions. Their time shifts from fire-fighting drift to reviewing pull requests. You are paying for a permanent platform upgrade, not a recurring managed task.

### Q2: "We are fully committed to SAP IAS. Does this lock us into a specific IdP?"

> **A:** No. The `TrustConfiguration` CRD accepts any SAML 2.0 or OIDC-compliant IdP — Microsoft Entra ID (Azure AD), Okta, PingFederate, or custom. IAS is the recommended federation hub because SAP has committed to it long-term and it gives you a single trust point into all BTP services. We configure IAS as the proxy and federate whatever corporate IdP you already have. You keep your existing IdP; you get IAS as the BTP-native layer.

### Q3: "How do you handle emergency access — break-glass scenarios?"

> **A:** We define a dedicated `EmergencyAccess` role collection with a single privileged role template and a strict zero-user assignment by default. Break-glass access is granted by an automated pipeline that (a) creates a time-boxed user assignment via the operator, (b) sends an alert, and (c) auto-revokes after a configurable TTL (default: 4 hours). The full event is recorded in both Git and the BTP audit log. No exceptions, no "I'll clean it up Monday."

---

## 6. When to Escalate

| Scenario | Escalate To | Why |
|---------|------------|-----|
| Customer has a custom on-premise Active Directory federation with complex claim transformation requirements | **Solution Architect** | Multi-hop federation (AD FS → Entra → IAS → BTP) requires architecture review beyond standard trust config templates |
| Customer needs to integrate S6 with a multi-subaccount hierarchy (directories + entitlements at scale) | **BTP Platform Engineer** | Role collection propagation and entitlement scoping across directories are owned by S1/S2; security config must align with the landscape CRDs |
| Customer is mid-XSUAA migration and has live production workloads that cannot tolerate downtime | **Solution Architect + BTP Platform Engineer** | Migration sequencing, shadow-run periods, and rollback procedures require joint ownership |
| Scope includes HANA DB privilege management or CF space-level org roles | **BTP Platform Engineer** | These are outside the security CRD surface; handled by CF and HANA controllers in S1/S2 |
| Customer requests a custom OAuth2 authorization server (not IAS/XSUAA) | **Solution Architect** | Non-standard OIDC flows may require custom middleware; needs architectural sign-off |

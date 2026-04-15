# Demo Brief – S7: BTP Integration Suite & Event Mesh

---

## 1. 30-Second Value Pitch

Every S/4HANA customer running SAP BTP needs a reliable, governed integration layer between their ERP core and the cloud services, partners, and microservices sitting around it. BTP Integration Suite is that layer — pre-built connectors, managed API gateway, and an event broker all in one platform. Instead of maintaining fragile point-to-point scripts that break with every S/4HANA upgrade, customers get a **managed, auditable, auto-scaling integration fabric** that connects OData, BAPI/RFC, IDoc, and modern REST/event-driven APIs with minimal custom code.

---

## 2. Key Differentiators vs. Custom Integration Scripts

- **Upgrade-safe by design.** BTP Integration Suite adapters are SAP-owned and maintained, so connector updates ship with the platform — not as emergency firefighting when S/4HANA upgrades break hand-rolled HTTP calls.
- **Governance, monitoring & alerting out of the box.** Every integration flow produces structured logs, error tiles, and message-level tracing inside the Integration Suite Operations dashboard. Custom scripts offer none of this without significant additional engineering.
- **Event-driven scalability via Event Mesh.** Asynchronous decoupling through the Advanced Event Mesh (based on Solace) lets high-volume IDoc/EDI and business event streams scale independently of the ABAP stack — no BTP application is held hostage to synchronous BAPI latency.

---

## 3. Demo Talking Points (5-Minute Walk-Through)

**Scenario:** A customer wants real-time sales order creation events from S/4HANA to trigger downstream fulfilment in a BTP Extension app.

| Minute | What you show | Key message |
|--------|---------------|-------------|
| 0:00–0:45 | Architecture diagram: S/4HANA → BTP Integration Suite (iFlow) → Event Mesh → BTP Extension App | "One clean, governed highway — no scripts, no firewall exceptions per app." |
| 0:45–1:45 | Open Integration Suite monitoring dashboard, show a live iFlow with green status and message throughput graph | "Operations visibility in 30 seconds — contrast with grepping server logs at 2 am." |
| 1:45–3:00 | Open iFlow designer, highlight S/4HANA OData sender adapter pre-configured with OAuth2 SAML Bearer; point to error-handling step and dead-letter queue | "SAP-maintained adapters; upgrade tested by SAP, not your team." |
| 3:00–4:00 | Switch to Event Mesh console, show topic subscription, replay capability, and backpressure settings | "Async decoupling — the BTP app processes at its own pace; S/4HANA is never blocked." |
| 4:00–5:00 | Show API Management portal: rate limiting policy on an OData facade; developer portal auto-generated from OpenAPI spec | "Every integration becomes a product — documented, versioned, governed." |

---

## 4. Integration Patterns Catalogue

### P1 — Real-Time OData Proxy (Synchronous)
- **Use case:** Fiori / BTP app needs live inventory or master data from S/4HANA.
- **Pattern:** BTP API Management exposes a governed OData facade → Integration Suite iFlow calls S/4HANA OData service via Cloud Connector.
- **Complexity:** Low. Typical setup: 1 day.

### P2 — Async Business Events via Event Mesh
- **Use case:** Decouple downstream consumers from S/4HANA transactional spikes (sales orders, goods movements).
- **Pattern:** S/4HANA Business Event Handling → AMQP publish to Advanced Event Mesh topic → subscriber iFlow or BTP app consumes at own pace.
- **Complexity:** Medium. Typical setup: 2–3 days including topic design.

### P3 — Batch IDoc / EDI Exchange
- **Use case:** B2B partner integration (invoices, purchase orders, ASNs).
- **Pattern:** S/4HANA IDoc → Integration Suite IDoc adapter → EDI mapping → partner SFTP/AS2 endpoint.
- **Complexity:** Medium–High depending on EDI standard (EDIFACT, ANSI X12). Typical setup: 3–5 days.

### P4 — BAPI/RFC Orchestration (Synchronous)
- **Use case:** Complex multi-step ERP transactions that cannot be expressed as OData (e.g., BOM explosion, complex pricing).
- **Pattern:** Integration Suite iFlow calls RFC/BAPI via Cloud Connector ABAP adapter; orchestrates multiple RFC calls; returns aggregated response.
- **Complexity:** Medium. Requires Cloud Connector and RFC function module docs.

### P5 — Master Data Replication (Near-Real-Time)
- **Use case:** Keep business partner, material, or cost-centre master data in sync across BTP services or 3rd-party SaaS.
- **Pattern:** S/4HANA Change Data Capture → Event Mesh → Integration Suite replication iFlow → target system REST API.
- **Complexity:** Medium. Requires change-pointer or Business Event Handling activation in S/4HANA.

---

## 5. Common Customer Questions & Answers

### Q1: "We already have PI/PO — why migrate to BTP Integration Suite?"
**A:** SAP has put PI/PO on a maintenance-only path; no new connectors or cloud-native features will be added. BTP Integration Suite is the strategic platform and the only place receiving investment for AI-assisted mapping, event mesh, and API management. The migration path (Migrate tool) is SAP-supported, and most iFlows can be imported with automated conversion. Staying on PI/PO means accruing technical debt that compounds with every S/4HANA upgrade.

### Q2: "Is all our integration data leaving our data centre?"
**A:** No — Cloud Connector creates an outbound tunnel from on-premise to BTP; no inbound firewall ports are opened. Payload data transits through BTP's integration runtime in the customer's chosen hyperscaler region, and SAP contractually prohibits access to message content. For regulated industries, private edition deployment on customer-owned infrastructure is available.

### Q3: "What does it actually cost?"
**A:** Licensing is consumption-based on message units processed. A typical mid-market scenario (50–200 integration flows, ~1M messages/month) lands between EUR 2,000–5,000/month all-in including API Management and Event Mesh. Compare that to 1–2 FTE maintaining custom scripts plus emergency-patch costs. We typically see total cost of ownership drop 30–50% over 3 years when you factor in reduced incident response.

---

## 6. When to Escalate

| Situation | Escalate to |
|-----------|-------------|
| Customer requires private edition / dedicated tenant (regulated industry, data residency law) | BTP Platform Engineer + SAP Account Executive |
| Complex EDI/B2B with custom EDIFACT or X12 variant requiring trading-partner onboarding at scale | EDI/B2B Solution Architect |
| Customer wants to integrate non-SAP systems (Salesforce, Workday) with advanced API monetisation or developer portal customisation | Integration & API Management Solution Architect |
| Existing PI/PO landscape >200 iFlows; migration complexity and risk assessment needed | SAP Integration Migration Specialist |
| Real-time latency SLA < 500 ms for high-frequency RFC/BAPI calls | Performance Architect (evaluate whether direct RFC or in-app extension is more appropriate) |

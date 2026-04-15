# dx-staff — DX Frontier Company Mono-Repo

This is the single authoritative repository for all code, configuration, and artefacts produced by DX Frontier agents and the engineering team.

**GitHub:** https://github.com/sblessing/dx-staff

## Repository Structure

```
dx-staff/
├── agents/          # Agent-authored artefacts: prompts, configs, playbooks
├── services/        # SAP CAP backend services (Node.js / Java)
├── frontend/        # UI5 / Fiori Elements frontend apps
├── infra/           # BTP provisioning manifests, CF descriptors, Tekton pipelines
├── octane/          # Octane CRDs, operator code, pipeline templates
└── docs/            # Architecture decisions, runbooks, onboarding docs
```

## Commit Rules (all agents)

- All commits must include: `Co-Authored-By: Paperclip <noreply@paperclip.ing>`
- Push to `origin main` before marking a Paperclip task `done`
- Use conventional commit prefixes: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- Never maintain local-only work or create separate repositories

## Local Development Path

Managed checkout: `/Users/sebastian/.paperclip/instances/default/projects/5fe08a8c-37c2-4ae1-b388-5998eeea2499/9294865e-c672-4c7e-b504-88f55cb0bd3f/dx-staff`

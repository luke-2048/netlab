# ADR-0001: Next.js on Vercel

- **Status:** Accepted
- **Date:** 2026-11-27

## Context

NetLab is a public portfolio project with networking and cloud tools. It needs:

- **Server-side code.** Some planned tools cannot run only in the browser. DNS lookups, mail record checks and TLS inspection need outbound network access, so a purely static site is not enough.
- **Low cost.** The project runs on a free tier.
- **Little operational overhead.** The time should go into the tools and the infrastructure code, not into patching servers.
- **A visible delivery pipeline.** Every change is checked automatically, and every pull request can be reviewed on a live preview before merge.
- **Infrastructure as code later.** The hosting platform should have a supported Terraform provider (Phase 3).

## Decision

Build the site with **Next.js (App Router) and TypeScript in strict mode**, and host it on **Vercel** (Hobby plan, default `*.vercel.app` domain). GitHub Actions is the CI quality gate, and Vercel's Git integration handles deployments.

## Alternatives considered

| Option                                         | Why not chosen                                                                                                                   |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Static site on GitHub Pages                    | Free and simple, but there is no server-side runtime, so the DNS and TLS tools would need a separate backend.                    |
| AWS (S3 + CloudFront + Lambda, or Amplify)     | Closest to enterprise cloud work, but much more setup and IAM surface for a small project, and costs are harder to keep at zero. |
| Container on Azure Container Apps or Cloud Run | Full control of the runtime, but it adds a container image, a registry and a deploy pipeline before any feature exists.          |
| Netlify                                        | Comparable developer experience. Vercel builds Next.js, so new framework features arrive there first.                            |

## Consequences

**Positive**

- Pages can be static or server-rendered, and route handlers give server-side code for the network tools without managing servers.
- Every pull request gets its own preview deployment, and `main` deploys to production automatically.
- No servers to patch, with HTTPS and a global CDN by default.
- The [Vercel Terraform provider](https://registry.terraform.io/providers/vercel/vercel/latest) supports the Infrastructure as Code work in Phase 3.

**Negative / trade-offs**

- Platform lock-in: some features (deployment model, edge network) are Vercel-specific. Mitigation: keep the tool logic in plain TypeScript modules that do not depend on Vercel APIs.
- The Hobby plan has usage limits and is intended for non-commercial use. That fits a portfolio project, but not a commercial product.
- Server-side functions have execution time and network limits that constrain the network tools.
- Less exposure to low-level cloud building blocks (VPCs, IAM, load balancers) than an AWS or Azure deployment. The Terraform phase and the architecture docs partly cover this.

# Infrastructure

This folder will hold the **Infrastructure as Code** for NetLab.

**Phase 3** adds Terraform configuration for the Vercel project, using the [Vercel Terraform provider](https://registry.terraform.io/providers/vercel/vercel/latest). It will manage the project settings, environment variables and domain configuration, which are currently set by hand in the Vercel dashboard.

Planned conventions:

- Remote state, never committed (`*.tfstate` is ignored in `.gitignore`).
- No secrets in code: the Vercel API token comes from the environment.
- `terraform fmt` and `terraform validate` run in CI.

# NetLab

[![CI](https://github.com/luke-2048/netlab/actions/workflows/ci.yml/badge.svg)](https://github.com/luke-2048/netlab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

NetLab is a small, public web toolbox for networking, IT infrastructure and cloud work: a subnet calculator, a DNS and mail analyzer, an HTTP/TLS inspector, and the infrastructure that runs it all, defined as code.

## Why it exists

I'm a systems administrator moving into cloud engineering. NetLab is where I show that work in public. The tools are things I use every day as a sysadmin. The way they are built and run is how I approach cloud work: automated checks on every change, infrastructure as code, documented decisions and least-privilege defaults.

The repository is meant to be read: the commit history, the CI pipeline and the [Architecture Decision Records](docs/adr/) show the reasoning behind each choice.

## Tech stack

| Area           | Choice                                                                                  |
| -------------- | --------------------------------------------------------------------------------------- |
| Framework      | [Next.js](https://nextjs.org/) (App Router) with TypeScript in strict mode              |
| Runtime        | Node.js 26 LTS, pinned in `.nvmrc` and `package.json`                                   |
| Hosting        | [Vercel](https://vercel.com/) with automatic preview deployments for every pull request |
| Quality        | ESLint, Prettier, `tsc --noEmit`, [Vitest](https://vitest.dev/)                         |
| CI             | GitHub Actions: least-privilege permissions, actions pinned to commit SHAs              |
| Dependencies   | Dependabot, weekly, for npm and GitHub Actions                                          |
| Infrastructure | Terraform for the Vercel project (Phase 3)                                              |

## Roadmap

- [x] **Phase 1 — Foundation:** project scaffold, code quality tooling, CI, Dependabot, docs and ADRs, placeholder home page
- [ ] **Phase 2 — Network tools:** subnet calculator, DNS & mail analyzer (SPF, DKIM, DMARC, MX), HTTP/TLS inspector
- [ ] **Phase 3 — Infrastructure as Code:** the Vercel project managed with Terraform ([`infra/`](infra/))
- [ ] **Phase 4 — Documentation:** architecture write-up and an architecture page on the site

## Run it locally

Requirements: Node.js 26 (see [`.nvmrc`](.nvmrc)) and npm.

```bash
git clone https://github.com/luke-2048/netlab.git
cd netlab
npm ci
npm run dev        # http://localhost:3000
```

The same checks that CI runs:

```bash
npm run lint           # ESLint
npm run format:check   # Prettier
npm run typecheck      # TypeScript
npm test               # Vitest
npm run build          # production build
```

## Repository layout

```text
src/app/            the website (Next.js App Router)
src/lib/            shared code and site configuration
infra/              infrastructure as code (Terraform, Phase 3)
docs/               architecture notes and decision records
.github/workflows/  CI pipeline
```

## Documentation

- [Architecture overview](docs/architecture.md)
- [Architecture Decision Records](docs/adr/)
  - [ADR-0001: Next.js on Vercel](docs/adr/0001-nextjs-on-vercel.md)

## License

[MIT](LICENSE)

# Harden Kit

Make an app or website secure fast: one skill, one prompt, one page.

Live site: [harden-kit-x7nq22.freebuff.site](https://harden-kit-x7nq22.freebuff.site)

Built from the security audit and fixes in the Ultra VPN project (server, dashboard, Cloudflare edge worker, installer, browser extension and Android shell). These are the reusable fixes, not the third-party repositories the project links to.

## Use it

1. Copy the prompt from `PROMPT.md`, or from the website.
2. Paste it into your AI coding agent in the repo you want to harden.
3. Install `SKILL.md` as a skill named `secure-my-app` if your agent supports skills. If not, keep `SKILL.md` next to the prompt; the prompt points the agent at it.

## Files

- `SKILL.md`: agent skill with the checklist, the fix rules and the verification tests.
- `PROMPT.md`: short prompt to paste into an agent.
- `site/`: one-page static website with copy and download buttons. No build step, no dependencies, no trackers.
- `brand/`: logo symbol, icon tile and the design concepts. See `brand/README.md`.

## Website

Open `site/public/index.html` locally, or host `site/public/` on any static host. The live copy runs on Freebuff Sites from `site/sites.manifest.json`. Every page works offline once loaded.

## License

`SKILL.md` and `PROMPT.md` are MIT licensed. See [LICENSE](LICENSE).

The website (`site/`), the logo and brand files (`brand/`), and the Harden Kit name are not covered by the MIT license. All rights reserved.

## Scope and limits

The kit fixes common, high-impact bugs: open admin routes, missing rate limits, leaked secrets, bad TLS flags, loose file permissions, missing headers, injection, SSRF, supply-chain gaps and weak browser shells. It does not replace a full audit. A static review cannot prove the absence of bugs.

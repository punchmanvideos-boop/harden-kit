---
name: secure-my-app
description: Audit an app or website for security bugs and fix them with the smallest safe change. Use when the user asks to make an app secure, fix vulnerabilities, harden auth, secrets, headers or a deploy, or pass a security review.
---

# Secure my app

Find the real security bugs, fix them in priority order, and prove each fix with one small test. Do not refactor, add features, or add dependencies.

## 1. Scope first

Read the code the request touches, then list every trust boundary:

- HTTP routes, websockets, webhooks
- auth checks and admin routes
- file uploads and path handling
- generated configs, installers, containers
- downloaded binaries, packages, CI workflows
- browser shells: pages, extensions, WebViews

Trust nothing from the client: path, query, body, headers, cookies, file names, webhook payloads, and values parsed from files.

## 2. Fix in priority order

### Critical

1. **Auth on every sensitive route.** Deny by default. Guard on the server, never only in the UI.
   - Admin keys need at least 16 random characters.
   - If an admin key is unset, refuse the admin route (fail closed, for example 503).
   - Compare secrets in constant time.
2. **Rate limit login, pairing, token, reset and admin routes.** Use a per-client limit and a global backstop (for example 5 per minute per client, 100 per minute in total). Return 429 with `Retry-After`. Drop old buckets so memory stays bounded.
3. **Keep secrets out of generated files and bundles.** Never write tokens or keys into config that a user pastes or commits. Use env vars or a secret store. Make generators print setup steps instead of values.
4. **Tight file permissions on files with secrets.** Create them with `umask 077`, then `chmod 600`. Existing files keep their old mode, so chmod again on upgrade.
5. **Verify TLS.** No `insecure=1`, `rejectUnauthorized: false`, `verify=False`, or `NODE_TLS_REJECT_UNAUTHORIZED=0`. Use the correct hostname or pin the CA.
6. **Same-origin and CSRF checks on state-changing requests.** Never combine CORS `*` with credentials. Allowlist origins.

### High

7. **Safety headers on HTML and API responses.** CSP (`default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and HSTS on HTTPS.
8. **Validate input at each boundary.** Reject with an allowlist or schema. Use parameterized SQL and safe APIs. Never pass user input to a shell, `eval`, or an unescaped template.
9. **Escape output for its context.** In browsers use `textContent`, not `innerHTML`. In HTML escape `& < > " '`.
10. **Keep file paths inside an allowed directory.** Resolve the real path and reject anything outside it.
11. **Block server-side request forgery.** Allowlist hosts and schemes for server fetches. Block loopback, link-local and cloud metadata ranges.
12. **Verify webhook and callback signatures.** Use constant-time compare and a timestamp window.
13. **Fail closed.** On error, deny and log. Stop helper processes and remove temporary rules when the main service stops.

### Supply chain

14. **Pin CI actions to a full commit SHA**, with the version in a comment.
15. **Pin downloads by SHA-256.** Check the hash before use. Do not trust a version tag alone.
16. **Keep a lockfile.** Do not run install scripts you have not read. Do not print secrets in logs or CI output.

### Browser shells

17. **No secret keys in extensions, WebViews, or page source.** Validate `postMessage` origins. Restrict WebView navigation to the expected host.

## 3. Prove each fix

Add one small regression test per security fix. For example:

- request without the key -> 401 or 403
- over the limit -> 429 and `Retry-After`
- admin key unset -> 503
- generated config contains no secret
- secret file mode is 600 (POSIX)
- HTML output is escaped, path outside the root is rejected
- CI workflow actions use 40-character SHAs

Run the typecheck and the focused tests. Do not hide failures.

## 4. Report

Keep commits small and grouped by theme. Do not push.

In the final message list: what changed, what you tested, and what you could not check (real deploy, TLS handshake, OS permissions, a physical device). A static review cannot prove the absence of bugs.

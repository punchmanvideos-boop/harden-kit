window.HARDEN_KIT_PROMPT = [
  "Harden this project for launch. Use the `secure-my-app` skill if it is installed. If not, follow `SKILL.md` next to this prompt.",
  "",
  "1. Read the code and list the trust boundaries: routes, auth, inputs, generated config, installers, downloads, CI, browser shells.",
  "2. Fix in priority order: auth, rate limits, secret exposure, TLS, file permissions, safety headers, input and output handling, supply-chain pinning, browser shells.",
  "3. Make the smallest change that fixes the root cause. No refactors, features, or new dependencies.",
  "4. Add one small regression test for each security fix.",
  "5. Run the typecheck and focused tests. Say what you could not check. Do not push.",
  "",
  "Start by listing the issues you find and their severity, then fix them."
].join("\n");

// Sites worker: serve the static files only. No API, no secrets, no logs.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};

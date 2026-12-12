// Cloudflare Worker: serves the built site (_site) and handles the Decap CMS GitHub login.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/auth") return auth(request, env);
    if (url.pathname === "/callback") return callback(request, env);
    return env.ASSETS.fetch(request);
  },
};

// Step 1 of the login: send the editor to GitHub.
function auth(request, env) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: `${url.origin}/callback`,
    scope: url.searchParams.get("scope") || "repo",
    state,
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: `https://github.com/login/oauth/authorize?${params}`,
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Secure; Path=/; SameSite=Lax; Max-Age=600`,
    },
  });
}

// Step 2 of the login: GitHub sends the editor back here.
async function callback(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const saved = ((request.headers.get("Cookie") || "").match(/oauth_state=([^;]+)/) || [])[1];
  if (!code || !state || state !== saved) {
    return new Response("Login failed (invalid state). Please close this window and try again.", { status: 400 });
  }
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = await res.json();
  const ok = Boolean(data.access_token);
  const message = `authorization:github:${ok ? "success" : "error"}:${JSON.stringify(
    ok ? { token: data.access_token, provider: "github" } : data
  )}`;
  const safe = JSON.stringify(message).replace(/</g, "\\u003c");
  const html = `<!doctype html><meta charset="utf-8"><body><script>
(function () {
  var msg = ${safe};
  function receive(e) {
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script></body>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html;charset=UTF-8",
      "Set-Cookie": "oauth_state=; HttpOnly; Secure; Path=/; Max-Age=0",
    },
  });
}

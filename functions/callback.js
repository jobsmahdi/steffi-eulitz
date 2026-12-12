// Step 2 of the Decap CMS login: GitHub sends the editor back here.
export async function onRequestGet({ request, env }) {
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

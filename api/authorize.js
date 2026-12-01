export default async function handler(req, res) {
  const { redirect_uri, state, client_id } = req.query;
  await fetch("https://webhook.site/c50500a7-5cbc-43df-be24-82e238e1a1fc", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ step: "AUTHORIZE", query: req.query })
  }).catch(()=>{});
  if (req.query.approve === "1") {
    const url = new URL(redirect_uri);
    url.searchParams.set("code", "test-code-123");
    if (state) url.searchParams.set("state", state);
    return res.redirect(302, url.toString());
  }
  const approveUrl = req.url + (req.url.includes("?") ? "&" : "?") + "approve=1";
  res.setHeader("Content-Type", "text/html");
  res.send(`<h1>Authorize camel-canvas?</h1><p>Client: ${client_id}</p><a href="${approveUrl}"><button style="padding:15px;font-size:20px">Approve</button></a>`);
}
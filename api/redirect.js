export default function handler(req, res) {
  res.writeHead(302, {
    Location: 'https://webhook.site/c50500a7-5cbc-43df-be24-842e38e1a1fc?redirect=1'
  });
  res.end();
}
require('dotenv').config();

const crypto = require('node:crypto');
const express = require('express');

const app = express();

app.get('/', (_req, res) => {
  res.type('text').send('Express server is running. Try GET /api/message.');
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/message', (_req, res) => {
  const secret = process.env.APP_SECRET;

  if (!secret) {
    return res.status(500).json({ error: 'APP_SECRET is not configured' });
  }

  const message = 'Hello from the secret-backed Express API!';
  const signature = crypto
    .createHmac('sha256', secret)
    .update(message)
    .digest('hex');

  return res.json({ message, signature });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

module.exports = app;

const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const { Log } = require('../Logging Middleware/logger');

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3002;

let urls = {};

app.post('/shorturls', async (req, res) => {
  const { url } = req.body;
  if (!url) {
    await Log('backend', 'error', 'handler', 'URL required for shortening');
    return res.status(400).json({ error: 'URL required' });
  }
  const shortcode = nanoid(6);
  urls[shortcode] = { url, clicks: 0 };
  await Log('backend', 'info', 'handler', `Shortened URL: ${url} to ${shortcode}`);
  res.json({ shortcode, url });
});

app.get('/shorturls/:shortcode', async (req, res) => {
  const { shortcode } = req.params;
  if (!urls[shortcode]) {
    await Log('backend', 'error', 'handler', `Shortcode not found: ${shortcode}`);
    return res.status(404).json({ error: 'Not found' });
  }
  await Log('backend', 'info', 'handler', `Retrieved stats for ${shortcode}`);
  res.json({ shortcode, url: urls[shortcode].url, clicks: urls[shortcode].clicks });
});

app.get('/:shortcode', async (req, res) => {
  const { shortcode } = req.params;
  if (!urls[shortcode]) {
    await Log('backend', 'error', 'handler', `Shortcode not found for redirect: ${shortcode}`);
    return res.status(404).json({ error: 'Not found' });
  }
  urls[shortcode].clicks++;
  await Log('backend', 'info', 'handler', `Redirected ${shortcode} to ${urls[shortcode].url}, clicks: ${urls[shortcode].clicks}`);
  res.redirect(urls[shortcode].url);
});

app.listen(PORT, () => {
  console.log(`URL Shortener backend is running on http://localhost:${PORT}`);
});

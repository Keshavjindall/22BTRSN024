import React, { useState } from 'react';
import axios from 'axios';
import { Tabs, Tab, Box, TextField, Button, Typography, List, ListItem, ListItemText, IconButton, Paper, Container } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';

function App() {
  const [tab, setTab] = useState(0);
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleShorten = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:3002/shorturls', { url: longUrl });
      setShortUrl(`http://localhost:3002/${res.data.shortcode}`);
      setStats(prev => [...prev, { shortcode: res.data.shortcode, url: res.data.url, clicks: 0 }]);
    } catch (err) {
      setError('Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const handleViewStats = async (shortcode) => {
    try {
      const res = await axios.get(`http://localhost:3002/shorturls/${shortcode}`);
      setStats(prev => prev.map(s => s.shortcode === shortcode ? { ...s, clicks: res.data.clicks } : s));
    } catch (err) {
      setError('Failed to fetch stats');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, p: 3, boxShadow: 3, borderRadius: 2, bgcolor: 'background.paper' }}>
      <Typography variant="h3" gutterBottom align="center" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
        URL Shortener
      </Typography>
      <Tabs value={tab} onChange={(e, v) => setTab(v)} centered textColor="primary" indicatorColor="primary" sx={{ mb: 3 }}>
        <Tab label="Shortener" />
        <Tab label="Statistics" />
      </Tabs>
      {tab === 0 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <TextField
            fullWidth
            label="Enter URL"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            sx={{ mb: 2 }}
            placeholder="https://example.com"
          />
          <Button variant="contained" onClick={handleShorten} disabled={loading} fullWidth>
            {loading ? 'Shortening...' : 'Shorten'}
          </Button>
          {shortUrl && (
            <Typography sx={{ mt: 2, wordBreak: 'break-word' }}>
              Short URL:{' '}
              <a href={shortUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2' }}>
                {shortUrl}
              </a>
            </Typography>
          )}
          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
        </Paper>
      )}
      {tab === 1 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <List>
            {stats.map((s) => (
              <ListItem key={s.shortcode} divider secondaryAction={
                <IconButton edge="end" aria-label="stats" onClick={() => handleViewStats(s.shortcode)}>
                  <BarChartIcon />
                </IconButton>
              }>
                <ListItemText
                  primary={`Short: http://localhost:3002/${s.shortcode}`}
                  secondary={`Original: ${s.url}, Clicks: ${s.clicks}`}
                />
              </ListItem>
            ))}
          </List>
          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
        </Paper>
      )}
    </Container>
  );
}

export default App;

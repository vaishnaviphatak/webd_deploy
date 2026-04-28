const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Home Route
app.get('/', (req, res) => {
  res.send('Application Deployed Successfully');
});

// Status Route
app.get('/status', (req, res) => {
  res.json({
    status: 'running',
    environment: process.env.NODE_ENV || 'production'
  });
});

// Port from environment variable
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
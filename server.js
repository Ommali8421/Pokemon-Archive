import express from 'express';

const app = express();
const PORT = process.env.PORT || 5001;

app.get('/', (req, res) => {
  res.send('Application Deployed Successfully');
});

app.get('/status', (req, res) => {
  res.json({
    status: 'running',
    environment: 'production'
  });
});

app.listen(PORT, () => {
  console.log(`Express server is running on port ${PORT}`);
});

import cors from 'cors';
import express from 'express';

import developersRouter from './routes/developers.js';
import managerRouter from './routes/manager.js';
import metricsRouter from './routes/metrics.js';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/developers', developersRouter);
app.use('/api/managers', developersRouter);
app.use('/api/metrics', metricsRouter);
app.use('/api/manager', managerRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`DevPulse backend listening on port ${port}`); 
});

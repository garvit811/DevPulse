import express from 'express';
import db from '../utils/db.js';
import { generateInsight } from '../utils/interpret.js';

const router = express.Router();
const monthOrder = ['2026-02', '2026-03', '2026-04'];

function getPreviousMonth(month) {
  const index = monthOrder.indexOf(month);
  return index > 0 ? monthOrder[index - 1] : null;
}

router.get('/:developerId/:month', (req, res) => {
  const { developerId, month } = req.params;
  const current = db.metrics.find(
    (metric) => metric.developer_id === developerId && metric.month === month
  );

  if (!current) {
    res.status(404).json({ error: 'No data found' });
    return;
  }

  const previousMonth = getPreviousMonth(month);
  const previous = previousMonth
    ? db.metrics.find(
        (metric) =>
          metric.developer_id === developerId && metric.month === previousMonth
      ) ?? null
    : null;

  const developer = db.developers.find(
    (person) => person.developer_id === developerId
  );
  const insight = generateInsight(current, previous);

  res.json({ developer, current, previous, insight });
});

export default router;

import express from 'express';
import db from '../utils/db.js';

const router = express.Router();
const monthOrder = ['2026-02', '2026-03', '2026-04'];

function getPreviousMonth(month) {
  const index = monthOrder.indexOf(month);
  return index > 0 ? monthOrder[index - 1] : null;
}

router.get('/:managerId/:month', (req, res) => {
  const { managerId, month } = req.params;
  const manager = db.managers.find((item) => item.manager_id === managerId);
  const current = db.manager_summaries.find(
    (summary) => summary.manager_id === managerId && summary.month === month
  );

  if (!manager || !current) {
    res.status(404).json({ error: 'No data found' });
    return;
  }

  const previousMonth = getPreviousMonth(month);
  const previous = previousMonth
    ? db.manager_summaries.find(
        (summary) =>
          summary.manager_id === managerId && summary.month === previousMonth
      ) ?? null
    : null;

  const team_members = db.developers
    .filter((developer) => developer.manager_id === managerId)
    .map((developer) => {
      const metrics = db.metrics.find(
        (metric) =>
          metric.developer_id === developer.developer_id &&
          metric.month === month
      );

      return {
        developer_name: developer.developer_name,
        level: developer.level,
        service_type: developer.service_type,
        avg_cycle_time_days: metrics?.avg_cycle_time_days ?? null,
        avg_lead_time_days: metrics?.avg_lead_time_days ?? null,
        bug_rate_pct: metrics?.bug_rate_pct ?? null,
        pattern_hint: metrics?.pattern_hint ?? 'No data'
      };
    });

  res.json({ manager, current, previous, team_members });
});

export default router;

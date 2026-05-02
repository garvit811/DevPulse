import { formatNumber, formatPercent } from '../../utils/formatters.js';
import MetricCard from './MetricCard.jsx';

export default function MetricGrid({ current, previous }) {
  const previousMetric = previous ?? {};

  const cards = [
    {
      label: 'Lead Time for Changes',
      value: formatNumber(current.avg_lead_time_days),
      unit: 'days',
      current: current.avg_lead_time_days,
      previous: previousMetric.avg_lead_time_days,
      lowerIsBetter: true
    },
    {
      label: 'Cycle Time',
      value: formatNumber(current.avg_cycle_time_days),
      unit: 'days',
      current: current.avg_cycle_time_days,
      previous: previousMetric.avg_cycle_time_days,
      lowerIsBetter: true
    },
    {
      label: 'Bug Rate',
      value: formatPercent(current.bug_rate_pct),
      unit: '%',
      current: current.bug_rate_pct,
      previous: previousMetric.bug_rate_pct,
      lowerIsBetter: true,
      displayMultiplier: 100,
      digits: 0
    },
    {
      label: 'Deployment Frequency',
      value: formatNumber(current.prod_deployments, 0),
      unit: 'deploys',
      current: current.prod_deployments,
      previous: previousMetric.prod_deployments,
      lowerIsBetter: false,
      digits: 0
    },
    {
      label: 'PR Throughput',
      value: formatNumber(current.merged_prs, 0),
      unit: 'PRs',
      current: current.merged_prs,
      previous: previousMetric.merged_prs,
      lowerIsBetter: false,
      digits: 0
    }
  ];

  return (
    <div className="metric-grid">
      {cards.map((card) => (
        <MetricCard key={card.label} {...card} />
      ))}
    </div>
  );
}

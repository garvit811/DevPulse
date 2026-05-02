export const MONTHS = [
  { value: '2026-02', label: 'February 2026' },
  { value: '2026-03', label: 'March 2026' },
  { value: '2026-04', label: 'April 2026' }
];

export function formatNumber(value, digits = 1) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }

  return Number(value).toFixed(digits).replace(/\.0$/, '');
}

export function formatPercent(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }

  return `${Math.round(Number(value) * 100)}%`;
}

export function formatDelta(value, unit, digits = 1) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, digits)} ${unit}`;
}

export function patternClass(pattern) {
  if (pattern === 'Healthy flow') return 'healthy';
  if (pattern === 'Quality watch') return 'quality';
  if (pattern === 'Needs review') return 'review';
  if (pattern === 'Watch bottlenecks') return 'quality';
  return 'neutral';
}

export function teamInsight(summary, members) {
  if (members.some((member) => member.pattern_hint === 'Needs review')) {
    return 'One or more developers on your team have high cycle times this month. Consider checking for blockers in your next 1:1s.';
  }

  if (summary.avg_bug_rate_pct > 0.2) {
    return 'Bug rate is elevated across the team. A short review of testing practices might help.';
  }

  return "Your team's metrics look healthy this month. Keep the momentum going.";
}

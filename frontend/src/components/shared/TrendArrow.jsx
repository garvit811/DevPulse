import { formatDelta } from '../../utils/formatters.js';

export default function TrendArrow({
  current,
  previous,
  lowerIsBetter = true,
  unit = '',
  displayMultiplier = 1,
  digits = 1
}) {
  if (previous === null || previous === undefined) {
    return <span className="trend neutral">— No prior data</span>;
  }

  const rawDelta = current - previous;
  const delta = rawDelta * displayMultiplier;

  if (Math.abs(rawDelta) < 0.001) {
    return <span className="trend neutral">→ {formatDelta(0, unit, digits)}</span>;
  }

  const improved = lowerIsBetter ? rawDelta < 0 : rawDelta > 0;
  const arrow = rawDelta > 0 ? '↑' : '↓';

  return (
    <span className={`trend ${improved ? 'improved' : 'worsened'}`}>
      {arrow} {formatDelta(delta, unit, digits)}
    </span>
  );
}

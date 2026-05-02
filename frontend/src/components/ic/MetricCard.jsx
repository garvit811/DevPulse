import TrendArrow from '../shared/TrendArrow.jsx';

export default function MetricCard({
  label,
  value,
  unit,
  current,
  previous,
  lowerIsBetter,
  displayMultiplier = 1,
  digits = 1
}) {
  return (
    <article className="metric-card">
      <div>
        <h3>{label}</h3>
        <p className="metric-value">{value}</p>
        <p className="metric-unit">{unit}</p>
      </div>
      <TrendArrow
        current={current}
        previous={previous}
        lowerIsBetter={lowerIsBetter}
        unit={unit === '%' ? '%' : unit}
        displayMultiplier={displayMultiplier}
        digits={digits}
      />
    </article>
  );
}

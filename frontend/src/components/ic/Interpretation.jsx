import SignalBadge from '../manager/SignalBadge.jsx';

export default function Interpretation({ current, insight }) {
  return (
    <section className="insight-section">
      <div className="section-heading">
        <p>What's happening</p>
        <SignalBadge label={current.pattern_hint} />
      </div>
      <p className="insight-copy">{insight.summary}</p>
    </section>
  );
}

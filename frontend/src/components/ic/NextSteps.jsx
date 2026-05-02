export default function NextSteps({ steps }) {
  return (
    <section className="insight-section">
      <div className="section-heading">
        <p>Suggested next steps</p>
      </div>
      <div className="next-steps">
        {steps.map((step, index) => (
          <article className="next-step-card" key={step}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </article>
        ))}
      </div>
      <p className="suggestion-note">
        These suggestions are based on your metrics pattern this month. Use your own judgment.
      </p>
    </section>
  );
}

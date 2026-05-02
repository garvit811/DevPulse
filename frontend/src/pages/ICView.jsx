import { useState } from 'react';
import MetricGrid from '../components/ic/MetricGrid.jsx';
import Interpretation from '../components/ic/Interpretation.jsx';
import NextSteps from '../components/ic/NextSteps.jsx';
import LoadingSpinner from '../components/shared/LoadingSpinner.jsx';
import Navbar from '../components/shared/Navbar.jsx';
import Selector from '../components/shared/Selector.jsx';
import { useMetrics } from '../hooks/useMetrics.js';

export default function ICView({ auth, onLogout }) {
  const [month, setMonth] = useState('2026-04');
  const { data, loading, error } = useMetrics(auth.userId, month);

  return (
    <main className="app-page ic-page">
      <Navbar auth={auth} onLogout={onLogout} />
      <div className="page-content">
        <div className="toolbar">
          <div>
            <p className="eyebrow">Individual contributor view</p>
            <h1>Your delivery story</h1>
          </div>
          <Selector month={month} onMonthChange={setMonth} />
        </div>

        {loading && <LoadingSpinner label="Loading metrics..." />}
        {error && <p className="empty-state">{error}</p>}

        {!loading && !error && data && (
          <>
            <section className="profile-strip">
              <div>
                <p className="profile-name">{data.developer.developer_name}</p>
                <p>{data.developer.team_name}</p>
              </div>
              <span>{data.developer.level}</span>
              <span className="service-badge">{data.developer.service_type}</span>
            </section>

            <div className="ic-layout">
              <section>
                <MetricGrid current={data.current} previous={data.previous} />
                {data.current.avg_review_wait_hours > 20 && (
                  <article className="review-callout">
                    <strong>Review wait</strong>
                    <p>
                      ⏱ Your PRs are waiting ~{Math.round(data.current.avg_review_wait_hours)} hours
                      for first review. This is the biggest driver of your lead time.
                    </p>
                  </article>
                )}
              </section>

              <aside className="insight-panel">
                <Interpretation current={data.current} insight={data.insight} />
                <NextSteps steps={data.insight.next_steps} />
              </aside>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

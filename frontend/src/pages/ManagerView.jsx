import { useState } from 'react';
import SignalBadge from '../components/manager/SignalBadge.jsx';
import TeamTable from '../components/manager/TeamTable.jsx';
import LoadingSpinner from '../components/shared/LoadingSpinner.jsx';
import Navbar from '../components/shared/Navbar.jsx';
import Selector from '../components/shared/Selector.jsx';
import TrendArrow from '../components/shared/TrendArrow.jsx';
import { useManagerSummary } from '../hooks/useManagerSummary.js';
import { formatNumber, formatPercent, teamInsight } from '../utils/formatters.js';

export default function ManagerView({ auth, onLogout }) {
  const [month, setMonth] = useState('2026-04');
  const { data, loading, error } = useManagerSummary(auth.userId, month);

  return (
    <main className="app-page manager-page">
      <Navbar auth={auth} onLogout={onLogout} />
      <div className="page-content manager-content">
        <div className="toolbar">
          <div>
            <p className="eyebrow">Manager view</p>
            <h1>{auth.teamName}</h1>
          </div>
          <Selector month={month} onMonthChange={setMonth} />
        </div>

        {loading && <LoadingSpinner label="Loading team metrics..." />}
        {error && <p className="empty-state">{error}</p>}

        {!loading && !error && data && (
          <>
            <section className="summary-strip">
              <article className="summary-box">
                <p>Avg Lead Time</p>
                <strong>{formatNumber(data.current.avg_lead_time_days)} days</strong>
                <TrendArrow
                  current={data.current.avg_lead_time_days}
                  previous={data.previous?.avg_lead_time_days}
                  lowerIsBetter
                  unit="days"
                />
              </article>
              <article className="summary-box">
                <p>Avg Cycle Time</p>
                <strong>{formatNumber(data.current.avg_cycle_time_days)} days</strong>
                <TrendArrow
                  current={data.current.avg_cycle_time_days}
                  previous={data.previous?.avg_cycle_time_days}
                  lowerIsBetter
                  unit="days"
                />
              </article>
              <article className="summary-box">
                <p>Avg Bug Rate</p>
                <strong>{formatPercent(data.current.avg_bug_rate_pct)}</strong>
                <TrendArrow
                  current={data.current.avg_bug_rate_pct}
                  previous={data.previous?.avg_bug_rate_pct}
                  lowerIsBetter
                  unit="%"
                  displayMultiplier={100}
                  digits={0}
                />
              </article>
              <article className="summary-box">
                <p>Team Signal</p>
                <SignalBadge label={data.current.signal} />
              </article>
            </section>

            <TeamTable members={data.team_members} />

            <section className="team-insight">
              <h2>Team insight</h2>
              <p>{teamInsight(data.current, data.team_members)}</p>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

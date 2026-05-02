import { formatNumber, formatPercent } from '../../utils/formatters.js';
import SignalBadge from './SignalBadge.jsx';

const severity = {
  'Needs review': 0,
  'Quality watch': 1,
  'Healthy flow': 2
};

export default function TeamTable({ members }) {
  const sortedMembers = [...members].sort(
    (a, b) => (severity[a.pattern_hint] ?? 99) - (severity[b.pattern_hint] ?? 99)
  );

  return (
    <div className="table-shell">
      <table className="team-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Level</th>
            <th>Service</th>
            <th>Cycle Time</th>
            <th>Lead Time</th>
            <th>Bug Rate</th>
            <th>Pattern</th>
          </tr>
        </thead>
        <tbody>
          {sortedMembers.map((member) => (
            <tr key={member.developer_name}>
              <td>{member.developer_name}</td>
              <td>{member.level}</td>
              <td className="capitalize">{member.service_type}</td>
              <td>{formatNumber(member.avg_cycle_time_days)} days</td>
              <td>{formatNumber(member.avg_lead_time_days)} days</td>
              <td>{formatPercent(member.bug_rate_pct)}</td>
              <td>
                <SignalBadge label={member.pattern_hint} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

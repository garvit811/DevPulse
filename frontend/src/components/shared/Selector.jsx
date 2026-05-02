import { MONTHS } from '../../utils/formatters.js';

export default function Selector({ month, onMonthChange }) {
  return (
    <label className="selector">
      <span>Month</span>
      <select value={month} onChange={(event) => onMonthChange(event.target.value)}>
        {MONTHS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

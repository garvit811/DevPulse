import { patternClass } from '../../utils/formatters.js';

export default function SignalBadge({ label }) {
  return <span className={`signal-badge ${patternClass(label)}`}>{label}</span>;
}

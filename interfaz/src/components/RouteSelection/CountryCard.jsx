import { CountryFlag } from '../CountryFlag/CountryFlag';
import './CountryCard.css';

export function CountryCard({ code, label, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`country-card ${selected ? 'is-selected' : ''}`}
      aria-pressed={selected}
      onClick={() => onSelect(code)}
    >
      <span className="country-card__identity">
        <CountryFlag code={code} />
        <span className="country-card__name">{label}</span>
      </span>

      <span className="country-card__check" aria-hidden="true">
        {selected && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
    </button>
  );
}

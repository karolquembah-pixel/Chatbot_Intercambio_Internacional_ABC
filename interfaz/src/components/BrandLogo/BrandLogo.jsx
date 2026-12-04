import { useLanguage } from '../../i18n/useLanguage';
import './BrandLogo.css';

export function BrandLogo() {
  const { t } = useLanguage();

  return (
    <div className="abc-brand" aria-label={t.brand.logoAriaLabel}>
      <div className="abc-brand__mark" aria-hidden="true">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="abc-brand__svg"
        >
          <defs>
            <linearGradient
              id="abcBrandGradient"
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3B71D8" />
              <stop offset="100%" stopColor="#8A76E8" />
            </linearGradient>
          </defs>
          <rect
            width="48"
            height="48"
            rx="14"
            fill="url(#abcBrandGradient)"
          />
          {/* Orbital mobility & connection arc */}
          <path
            d="M11.5 29.5C15.5 18.5 32.5 18.5 36.5 29.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M15 19.5C19.5 13.5 28.5 13.5 33 19.5"
            stroke="#DDE8FF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeDasharray="2.5 3.5"
          />
          {/* Stylized open book (learning) */}
          <path
            d="M24 22.5V34M24 22.5C21.2 21.1 18.1 21.1 15.6 22.3V32.2C18.1 31.1 21.2 31.1 24 32.5M24 22.5C26.8 21.1 29.9 21.1 32.4 22.3V32.2C29.9 31.1 26.8 31.1 24 32.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Connection nodes */}
          <circle cx="11.5" cy="29.5" r="2.3" fill="#FFFFFF" />
          <circle cx="36.5" cy="29.5" r="2.3" fill="#EAE4FF" />
          <circle cx="24" cy="14.5" r="2" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="abc-brand__text">
        <span className="abc-brand__code">{t.brand.code}</span>
        <span className="abc-brand__name">{t.brand.fullName}</span>
      </div>
    </div>
  );
}

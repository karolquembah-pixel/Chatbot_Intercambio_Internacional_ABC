import { useLanguage } from '../../i18n/useLanguage';
import './LanguageSelector.css';

export function LanguageSelector() {
  const { language, setLanguage, languages, t } = useLanguage();

  return (
    <div
      className="lang-selector"
      role="group"
      aria-label={t.languageSelector.ariaLabel}
    >
      <span className="lang-selector__icon" aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19Z" />
        </svg>
      </span>

      <div className="lang-selector__options">
        {languages.map((item) => {
          const isActive = language === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLanguage(item.code)}
              aria-pressed={isActive}
              lang={item.code}
              className={`lang-selector__btn ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useLanguage } from '../i18n/useLanguage';
import { BrandLogo } from '../components/BrandLogo/BrandLogo';
import { LanguageSelector } from '../components/LanguageSelector/LanguageSelector';
import './SessionExpiredView.css';

export function SessionExpiredView({ onRestart }) {
  const { t } = useLanguage();

  return (
    <div className="session-expired-page">
      <header className="session-expired-header">
        <div className="session-expired-header__inner">
          <BrandLogo />
          <LanguageSelector />
        </div>
      </header>

      <main className="session-expired-main">
        <section
          className="session-expired-card"
          aria-labelledby="session-expired-title"
        >
          <h1 id="session-expired-title" className="session-expired-card__title">
            {t.session.expiredTitle}
          </h1>
          <p className="session-expired-card__message">
            {t.session.expiredMessage}
          </p>
          <button
            type="button"
            className="session-expired-card__btn"
            onClick={onRestart}
          >
            {t.session.startNewSession}
          </button>
        </section>
      </main>
    </div>
  );
}

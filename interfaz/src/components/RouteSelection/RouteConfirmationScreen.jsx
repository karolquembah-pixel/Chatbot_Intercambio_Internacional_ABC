import { useLanguage } from '../../i18n/useLanguage';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { CountryFlag } from '../CountryFlag/CountryFlag';
import { LanguageSelector } from '../LanguageSelector/LanguageSelector';
import { ProgressIndicator } from '../ProgressIndicator/ProgressIndicator';
import './RouteConfirmationScreen.css';

export function RouteConfirmationScreen({
  originCountry,
  destinationCountry,
  onBackToHome,
  onBackToEdit,
  onConfirm,
}) {
  const { t } = useLanguage();

  return (
    <div className="confirm-page">
      <div className="confirm-page__backdrop" aria-hidden="true">
        <div className="confirm-page__orb confirm-page__orb--blue" />
        <div className="confirm-page__orb confirm-page__orb--lavender" />
      </div>

      <header className="confirm-header">
        <div className="confirm-header__inner">
          <BrandLogo />
          <div className="confirm-header__right">
            <button
              type="button"
              className="confirm-back-home"
              onClick={onBackToHome}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>{t.navigation.backToHome}</span>
            </button>
            <LanguageSelector />
          </div>
        </div>
      </header>

      <main className="confirm-main">
        <div className="confirm-container">
          <ProgressIndicator currentStep={1} />

          <section
            className="confirm-card"
            aria-labelledby="route-confirmation-title"
          >
            <h1 id="route-confirmation-title" className="confirm-card__title">
              {t.routeConfirmation.title}
            </h1>

            <div className="confirm-route-display">
              <div className="confirm-route-country">
                <CountryFlag code={originCountry} size="lg" />
                <span className="confirm-route-country__name">
                  {t.countries[originCountry]}
                </span>
              </div>

              <span className="confirm-route-arrow" aria-hidden="true">
                →
              </span>

              <div className="confirm-route-country">
                <CountryFlag code={destinationCountry} size="lg" />
                <span className="confirm-route-country__name">
                  {t.countries[destinationCountry]}
                </span>
              </div>
            </div>

            <div className="confirm-actions">
              <button
                type="button"
                className="confirm-btn confirm-btn--secondary"
                onClick={onBackToEdit}
              >
                {t.routeConfirmation.backToEdit}
              </button>

              <button
                type="button"
                className="confirm-btn confirm-btn--primary"
                onClick={onConfirm}
              >
                <span>{t.routeConfirmation.confirmAndContinue}</span>
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

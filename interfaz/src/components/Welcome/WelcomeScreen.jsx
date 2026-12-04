import { useLanguage } from '../../i18n/useLanguage';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { LanguageSelector } from '../LanguageSelector/LanguageSelector';
import { WelcomeIllustration } from './WelcomeIllustration';
import './WelcomeScreen.css';

export function WelcomeScreen({ onStart }) {
  const { t } = useLanguage();

  return (
    <div className="welcome-page">
      <div className="welcome-page__backdrop" aria-hidden="true">
        <div className="welcome-page__orb welcome-page__orb--blue" />
        <div className="welcome-page__orb welcome-page__orb--lavender" />
      </div>

      <header className="welcome-header">
        <div className="welcome-header__inner">
          <BrandLogo />
          <LanguageSelector />
        </div>
      </header>

      <main className="welcome-main">
        <section className="welcome-hero" aria-labelledby="welcome-title">
          <div className="welcome-hero__content">
            <p className="welcome-hero__slogan">{t.welcome.slogan}</p>

            <h1 id="welcome-title" className="welcome-hero__title">
              {t.brand.combinedTitle}
            </h1>

            <p className="welcome-hero__description">
              {t.welcome.description}
            </p>

            <div className="welcome-hero__actions">
              <button
                type="button"
                className="welcome-cta"
                onClick={onStart}
              >
                <span>{t.welcome.ctaStart}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="welcome-cta__arrow"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="welcome-hero__visual">
            <div className="welcome-illustration">
              <WelcomeIllustration />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

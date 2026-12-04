import { useLanguage } from '../../i18n/useLanguage';
import './ProgressIndicator.css';

export function ProgressIndicator({ currentStep = 1 }) {
  const { t } = useLanguage();
  const progressPercent = currentStep === 1 ? 50 : 100;

  return (
    <nav
      className="progress-tracker"
      aria-label={t.progress.ariaLabel}
    >
      <div className="progress-tracker__bar-wrap" aria-hidden="true">
        <div
          className="progress-tracker__bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <ol className="progress-tracker__steps">
        <li
          className={`progress-tracker__step ${currentStep === 1 ? 'is-active' : 'is-completed'}`}
          aria-current={currentStep === 1 ? 'step' : undefined}
        >
          <span className="progress-tracker__dot" aria-hidden="true">
            1
          </span>
          <span className="progress-tracker__label">{t.progress.step1}</span>
        </li>

        <li
          className={`progress-tracker__step ${currentStep === 2 ? 'is-active' : 'is-upcoming'}`}
          aria-current={currentStep === 2 ? 'step' : undefined}
        >
          <span className="progress-tracker__dot" aria-hidden="true">
            2
          </span>
          <span className="progress-tracker__label">{t.progress.step2}</span>
        </li>
      </ol>
    </nav>
  );
}

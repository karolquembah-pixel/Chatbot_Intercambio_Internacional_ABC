import { useEffect, useRef, useState } from 'react';
import {
  COUNTRIES,
  getAvailableDestinations,
  getAvailableSecondNationalities,
  isValidRoute,
} from '../../data/exchangeRoutes';
import { useLanguage } from '../../i18n/useLanguage';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { CountryFlag } from '../CountryFlag/CountryFlag';
import { LanguageSelector } from '../LanguageSelector/LanguageSelector';
import { ProgressIndicator } from '../ProgressIndicator/ProgressIndicator';
import { CountryCard } from './CountryCard';
import './RouteSelectionScreen.css';

export function RouteSelectionScreen({
  routeData,
  onChangeRouteData,
  onBackToHome,
  onContinue,
}) {
  const { t } = useLanguage();
  const [errors, setErrors] = useState({});
  const [conflictPrompts, setConflictPrompts] = useState({
    secondNationality: false,
    destinationCountry: false,
  });
  const [editingField, setEditingField] = useState(null);
  const [pendingReturnToSummary, setPendingReturnToSummary] = useState(false);

  const primaryRef = useRef(null);
  const secondRef = useRef(null);
  const originRef = useRef(null);
  const destinationRef = useRef(null);
  const summaryRef = useRef(null);

  const {
    primaryNationality,
    hasSecondNationality,
    secondNationality,
    originCountry,
    destinationCountry,
  } = routeData;

  const availableSecondNationalities =
    getAvailableSecondNationalities(primaryNationality);
  const availableDestinations = getAvailableDestinations(originCountry);

  const isSecondNationalityValid =
    hasSecondNationality !== 'yes' || Boolean(secondNationality);

  const isSelectionComplete =
    Boolean(primaryNationality) &&
    isSecondNationalityValid &&
    Boolean(originCountry) &&
    Boolean(destinationCountry) &&
    isValidRoute(originCountry, destinationCountry);

  useEffect(() => {
    if (pendingReturnToSummary && isSelectionComplete && summaryRef.current) {
      summaryRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
      setPendingReturnToSummary(false);
      setEditingField(null);
    }
  }, [pendingReturnToSummary, isSelectionComplete]);

  const scrollToField = (fieldKey) => {
    const refMap = {
      primaryNationality: primaryRef,
      secondNationality: secondRef,
      originCountry: originRef,
      destinationCountry: destinationRef,
    };
    const target = refMap[fieldKey]?.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.focus({ preventScroll: true });
    }
  };

  const handleSelectPrimaryNationality = (code) => {
    const hasConflict =
      hasSecondNationality === 'yes' && secondNationality === code;

    const nextData = {
      ...routeData,
      primaryNationality: code,
      secondNationality: hasConflict ? null : secondNationality,
    };

    onChangeRouteData(nextData);
    setErrors((prev) => ({ ...prev, primaryNationality: undefined }));
    setConflictPrompts((prev) => ({
      ...prev,
      secondNationality: hasConflict,
    }));

    if (editingField === 'primaryNationality') {
      if (hasConflict) {
        setEditingField('secondNationality');
        setTimeout(() => scrollToField('secondNationality'), 60);
      } else {
        setPendingReturnToSummary(true);
      }
    }
  };

  const handleSelectHasSecondNationality = (choice) => {
    const nextData = {
      ...routeData,
      hasSecondNationality: choice,
      secondNationality: choice === 'yes' ? secondNationality : null,
    };

    onChangeRouteData(nextData);
    setErrors((prev) => ({ ...prev, secondNationality: undefined }));
    if (choice === 'no') {
      setConflictPrompts((prev) => ({ ...prev, secondNationality: false }));
      if (editingField === 'secondNationality') {
        setPendingReturnToSummary(true);
      }
    }
  };

  const handleSelectSecondNationality = (code) => {
    const nextData = {
      ...routeData,
      secondNationality: code,
    };

    onChangeRouteData(nextData);
    setErrors((prev) => ({ ...prev, secondNationality: undefined }));
    setConflictPrompts((prev) => ({ ...prev, secondNationality: false }));

    if (editingField === 'secondNationality') {
      setPendingReturnToSummary(true);
    }
  };

  const handleSelectOriginCountry = (code) => {
    const hasConflict = destinationCountry === code;

    const nextData = {
      ...routeData,
      originCountry: code,
      destinationCountry: hasConflict ? null : destinationCountry,
    };

    onChangeRouteData(nextData);
    setErrors((prev) => ({ ...prev, originCountry: undefined }));
    setConflictPrompts((prev) => ({
      ...prev,
      destinationCountry: hasConflict,
    }));

    if (editingField === 'originCountry') {
      if (hasConflict) {
        setEditingField('destinationCountry');
        setTimeout(() => scrollToField('destinationCountry'), 60);
      } else {
        setPendingReturnToSummary(true);
      }
    }
  };

  const handleSelectDestinationCountry = (code) => {
    const nextData = {
      ...routeData,
      destinationCountry: code,
    };

    onChangeRouteData(nextData);
    setErrors((prev) => ({ ...prev, destinationCountry: undefined }));
    setConflictPrompts((prev) => ({ ...prev, destinationCountry: false }));

    if (editingField === 'destinationCountry') {
      setPendingReturnToSummary(true);
    }
  };

  const handleEditSummaryField = (fieldKey) => {
    setEditingField(fieldKey);
    scrollToField(fieldKey);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!primaryNationality) {
      nextErrors.primaryNationality =
        t.routeSelection.fields.primaryNationality.errorRequired;
    }

    if (hasSecondNationality === 'yes' && !secondNationality) {
      nextErrors.secondNationality =
        t.routeSelection.fields.secondNationality.errorRequired;
    }

    if (!originCountry) {
      nextErrors.originCountry =
        t.routeSelection.fields.originCountry.errorRequired;
    }

    if (!destinationCountry || !isValidRoute(originCountry, destinationCountry)) {
      nextErrors.destinationCountry =
        t.routeSelection.fields.destinationCountry.errorRequired;
    }

    setErrors(nextErrors);

    const firstErrorField = [
      'primaryNationality',
      'secondNationality',
      'originCountry',
      'destinationCountry',
    ].find((key) => Boolean(nextErrors[key]));

    if (firstErrorField) {
      scrollToField(firstErrorField);
      return;
    }

    onContinue();
  };

  return (
    <div className="route-page">
      <div className="route-page__backdrop" aria-hidden="true">
        <div className="route-page__orb route-page__orb--blue" />
        <div className="route-page__orb route-page__orb--lavender" />
      </div>

      <header className="route-header">
        <div className="route-header__inner">
          <div className="route-header__left">
            <BrandLogo />
          </div>

          <div className="route-header__right">
            <button
              type="button"
              className="route-back-home"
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

      <main className="route-main">
        <div className="route-container">
          <div className="route-top">
            <h1 className="route-title">{t.routeSelection.title}</h1>
            <ProgressIndicator currentStep={1} />
          </div>

          <form className="route-form" onSubmit={handleSubmit} noValidate>
            {/* 1. Nacionalidad principal */}
            <section
              ref={primaryRef}
              tabIndex={-1}
              aria-labelledby="question-primary-nationality"
              className={`route-section ${
                editingField === 'primaryNationality' ? 'is-editing' : ''
              } ${errors.primaryNationality ? 'has-error' : ''}`}
            >
              <h2
                id="question-primary-nationality"
                className="route-section__question"
              >
                {t.routeSelection.fields.primaryNationality.question}
              </h2>

              <div className="route-cards-grid">
                {COUNTRIES.map((country) => (
                  <CountryCard
                    key={country.code}
                    code={country.code}
                    label={t.countries[country.code]}
                    selected={primaryNationality === country.code}
                    onSelect={handleSelectPrimaryNationality}
                  />
                ))}
              </div>

              {errors.primaryNationality && (
                <p className="route-field-error" role="alert">
                  {errors.primaryNationality}
                </p>
              )}
            </section>

            {/* 2. Segunda nacionalidad (opcional) */}
            <section
              ref={secondRef}
              tabIndex={-1}
              aria-labelledby="question-second-nationality"
              className={`route-section ${
                editingField === 'secondNationality' ? 'is-editing' : ''
              } ${errors.secondNationality ? 'has-error' : ''}`}
            >
              <h2
                id="question-second-nationality"
                className="route-section__question"
              >
                {t.routeSelection.fields.secondNationality.question}
              </h2>

              <div
                className="route-boolean-group"
                role="group"
                aria-labelledby="question-second-nationality"
              >
                <button
                  type="button"
                  className={`route-boolean-btn ${
                    hasSecondNationality === 'yes' ? 'is-selected' : ''
                  }`}
                  aria-pressed={hasSecondNationality === 'yes'}
                  onClick={() => handleSelectHasSecondNationality('yes')}
                >
                  <span>{t.routeSelection.fields.secondNationality.yes}</span>
                  <span className="route-boolean-btn__check" aria-hidden="true">
                    {hasSecondNationality === 'yes' && (
                      <svg
                        width="13"
                        height="13"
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

                <button
                  type="button"
                  className={`route-boolean-btn ${
                    hasSecondNationality === 'no' ? 'is-selected' : ''
                  }`}
                  aria-pressed={hasSecondNationality === 'no'}
                  onClick={() => handleSelectHasSecondNationality('no')}
                >
                  <span>{t.routeSelection.fields.secondNationality.no}</span>
                  <span className="route-boolean-btn__check" aria-hidden="true">
                    {hasSecondNationality === 'no' && (
                      <svg
                        width="13"
                        height="13"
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
              </div>

              {hasSecondNationality === 'yes' && (
                <div className="route-subsection">
                  {primaryNationality ? (
                    <div className="route-cards-grid route-cards-grid--two">
                      {availableSecondNationalities.map((country) => (
                        <CountryCard
                          key={country.code}
                          code={country.code}
                          label={t.countries[country.code]}
                          selected={secondNationality === country.code}
                          onSelect={handleSelectSecondNationality}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="route-field-hint">
                      {t.routeSelection.fields.secondNationality.needPrimaryHint}
                    </p>
                  )}
                </div>
              )}

              {conflictPrompts.secondNationality &&
                !errors.secondNationality && (
                  <p className="route-field-prompt" role="status">
                    {t.routeSelection.fields.secondNationality.selectOtherPrompt}
                  </p>
                )}

              {errors.secondNationality && (
                <p className="route-field-error" role="alert">
                  {errors.secondNationality}
                </p>
              )}
            </section>

            {/* 3. País de origen */}
            <section
              ref={originRef}
              tabIndex={-1}
              aria-labelledby="question-origin-country"
              className={`route-section ${
                editingField === 'originCountry' ? 'is-editing' : ''
              } ${errors.originCountry ? 'has-error' : ''}`}
            >
              <h2
                id="question-origin-country"
                className="route-section__question"
              >
                {t.routeSelection.fields.originCountry.question}
              </h2>

              <div className="route-cards-grid">
                {COUNTRIES.map((country) => (
                  <CountryCard
                    key={country.code}
                    code={country.code}
                    label={t.countries[country.code]}
                    selected={originCountry === country.code}
                    onSelect={handleSelectOriginCountry}
                  />
                ))}
              </div>

              {errors.originCountry && (
                <p className="route-field-error" role="alert">
                  {errors.originCountry}
                </p>
              )}
            </section>

            {/* 4. País de destino */}
            <section
              ref={destinationRef}
              tabIndex={-1}
              aria-labelledby="question-destination-country"
              className={`route-section ${
                editingField === 'destinationCountry' ? 'is-editing' : ''
              } ${errors.destinationCountry ? 'has-error' : ''}`}
            >
              <h2
                id="question-destination-country"
                className="route-section__question"
              >
                {t.routeSelection.fields.destinationCountry.question}
              </h2>
              <p className="route-section__helper">
                {t.routeSelection.fields.destinationCountry.helper}
              </p>

              {originCountry ? (
                <div className="route-cards-grid route-cards-grid--two">
                  {availableDestinations.map((country) => (
                    <CountryCard
                      key={country.code}
                      code={country.code}
                      label={t.countries[country.code]}
                      selected={destinationCountry === country.code}
                      onSelect={handleSelectDestinationCountry}
                    />
                  ))}
                </div>
              ) : (
                <p className="route-field-hint">
                  {t.routeSelection.fields.destinationCountry.needOriginHint}
                </p>
              )}

              {conflictPrompts.destinationCountry &&
                !errors.destinationCountry && (
                  <p className="route-field-prompt" role="status">
                    {
                      t.routeSelection.fields.destinationCountry
                        .changedOriginPrompt
                    }
                  </p>
                )}

              {errors.destinationCountry && (
                <p className="route-field-error" role="alert">
                  {errors.destinationCountry}
                </p>
              )}
            </section>

            {/* Resumen de las respuestas */}
            {isSelectionComplete && (
              <section
                ref={summaryRef}
                aria-labelledby="route-summary-title"
                className="route-summary"
              >
                <h2 id="route-summary-title" className="route-summary__title">
                  {t.routeSelection.summary.title}
                </h2>

                <dl className="route-summary__list">
                  <div className="route-summary__item">
                    <div className="route-summary__info">
                      <dt className="route-summary__label">
                        {t.routeSelection.summary.primaryNationality}
                      </dt>
                      <dd className="route-summary__value">
                        <CountryFlag code={primaryNationality} size="sm" />
                        <span>{t.countries[primaryNationality]}</span>
                      </dd>
                    </div>
                    <button
                      type="button"
                      className="route-summary__edit"
                      aria-label={`${t.routeSelection.summary.editAriaPrefix}: ${t.routeSelection.summary.primaryNationality}`}
                      onClick={() => handleEditSummaryField('primaryNationality')}
                    >
                      {t.routeSelection.summary.editButton}
                    </button>
                  </div>

                  {hasSecondNationality === 'yes' && secondNationality && (
                    <div className="route-summary__item">
                      <div className="route-summary__info">
                        <dt className="route-summary__label">
                          {t.routeSelection.summary.secondNationality}
                        </dt>
                        <dd className="route-summary__value">
                          <CountryFlag code={secondNationality} size="sm" />
                          <span>{t.countries[secondNationality]}</span>
                        </dd>
                      </div>
                      <button
                        type="button"
                        className="route-summary__edit"
                        aria-label={`${t.routeSelection.summary.editAriaPrefix}: ${t.routeSelection.summary.secondNationality}`}
                        onClick={() =>
                          handleEditSummaryField('secondNationality')
                        }
                      >
                        {t.routeSelection.summary.editButton}
                      </button>
                    </div>
                  )}

                  <div className="route-summary__item">
                    <div className="route-summary__info">
                      <dt className="route-summary__label">
                        {t.routeSelection.summary.originCountry}
                      </dt>
                      <dd className="route-summary__value">
                        <CountryFlag code={originCountry} size="sm" />
                        <span>{t.countries[originCountry]}</span>
                      </dd>
                    </div>
                    <button
                      type="button"
                      className="route-summary__edit"
                      aria-label={`${t.routeSelection.summary.editAriaPrefix}: ${t.routeSelection.summary.originCountry}`}
                      onClick={() => handleEditSummaryField('originCountry')}
                    >
                      {t.routeSelection.summary.editButton}
                    </button>
                  </div>

                  <div className="route-summary__item">
                    <div className="route-summary__info">
                      <dt className="route-summary__label">
                        {t.routeSelection.summary.destinationCountry}
                      </dt>
                      <dd className="route-summary__value">
                        <CountryFlag code={destinationCountry} size="sm" />
                        <span>{t.countries[destinationCountry]}</span>
                      </dd>
                    </div>
                    <button
                      type="button"
                      className="route-summary__edit"
                      aria-label={`${t.routeSelection.summary.editAriaPrefix}: ${t.routeSelection.summary.destinationCountry}`}
                      onClick={() =>
                        handleEditSummaryField('destinationCountry')
                      }
                    >
                      {t.routeSelection.summary.editButton}
                    </button>
                  </div>
                </dl>
              </section>
            )}

            {/* Botón Continuar (al final de la pantalla, nunca fijo ni flotante) */}
            <div className="route-actions">
              <button type="submit" className="route-continue-btn">
                <span>{t.routeSelection.ctaContinue}</span>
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
                  className="route-continue-btn__arrow"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

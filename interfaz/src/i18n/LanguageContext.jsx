import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from './translations';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);

  const validLanguage = TRANSLATIONS[language] ? language : DEFAULT_LANGUAGE;
  const t = TRANSLATIONS[validLanguage];

  useEffect(() => {
    document.documentElement.lang = validLanguage;
    document.title = t.meta.pageTitle;
  }, [validLanguage, t.meta.pageTitle]);

  const value = useMemo(
    () => ({
      language: validLanguage,
      setLanguage: (nextLang) => {
        if (TRANSLATIONS[nextLang]) {
          setLanguage(nextLang);
        }
      },
      languages: SUPPORTED_LANGUAGES,
      t,
    }),
    [validLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

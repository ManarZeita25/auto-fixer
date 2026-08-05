// src/i18n/hooks/useTranslation.ts
import { useLanguageStore } from "@/i18n/store/Languagestore";
import { translations, type TranslationKey } from "@/i18n/Translations";
export function useTranslation() {
  const language = useLanguageStore((s) => s.language);
  const t = (key: TranslationKey) => translations[language][key];
  return { t, language };
}

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LanguageStore } from "../Translations";
export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: "en",
      setLanguage: (lang) => {
        set({ language: lang });
        // Apply RTL to the entire document
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;
      },
      isRTL: () => get().language === "ar",
    }),
    { name: "language-store" },
  ),
);

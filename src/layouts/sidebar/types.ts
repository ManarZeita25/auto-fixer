import type { TranslationKey } from "@/i18n/Translations";

export type SidebarSectionProps = {
  hasPage: (page: string) => boolean;
  isActive: (path: string) => boolean;
  navigate: (path: string) => void;
};

export type SidebarSubItem = {
  labelKey: TranslationKey;
  path: string;
  pageKey: string;
};

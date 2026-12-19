import { Locale } from "@/i18n/config";
import { ARTICLE_BACKUPS_BATCH_1 } from "./articleBackupsBatch1";
import { ARTICLE_BACKUPS_BATCH_2 } from "./articleBackupsBatch2";
import { ARTICLE_BACKUPS_BATCH_1_EN } from "./articleBackupsBatch1En";
import { ARTICLE_BACKUPS_BATCH_2_EN } from "./articleBackupsBatch2En";
import { ARTICLE_BACKUPS_BATCH_1_ES } from "./articleBackupsBatch1Es";
import { ARTICLE_BACKUPS_BATCH_2_ES } from "./articleBackupsBatch2Es";

export const ARTICLE_BACKUPS: Record<string, string> = {
  ...ARTICLE_BACKUPS_BATCH_1,
  ...ARTICLE_BACKUPS_BATCH_2,
};

export const ARTICLE_BACKUPS_BY_LOCALE: Record<Locale, Record<string, string>> = {
  pt: ARTICLE_BACKUPS,
  en: {
    ...ARTICLE_BACKUPS_BATCH_1_EN,
    ...ARTICLE_BACKUPS_BATCH_2_EN,
  },
  es: {
    ...ARTICLE_BACKUPS_BATCH_1_ES,
    ...ARTICLE_BACKUPS_BATCH_2_ES,
  },
};

export function getArticleBackup(slug: string, locale: Locale = "pt"): string {
  return ARTICLE_BACKUPS_BY_LOCALE[locale]?.[slug] ?? ARTICLE_BACKUPS[slug] ?? "";
}

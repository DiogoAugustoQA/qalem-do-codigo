import { ARTICLE_BACKUPS_BATCH_1 } from "./articleBackupsBatch1";
import { ARTICLE_BACKUPS_BATCH_2 } from "./articleBackupsBatch2";

export const ARTICLE_BACKUPS: Record<string, string> = {
  ...ARTICLE_BACKUPS_BATCH_1,
  ...ARTICLE_BACKUPS_BATCH_2,
};

export function getArticleBackup(slug: string): string {
  return ARTICLE_BACKUPS[slug] ?? "";
}

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import site from './site.json';

/** Address of the résumé, or an empty string until the PDF is in public/. */
export function resumeLink(): string {
  if (!existsSync(join(process.cwd(), 'public', site.resumeFile))) return '';
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${site.resumeFile}`;
}

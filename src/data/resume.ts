import { existsSync } from 'node:fs';
import { join } from 'node:path';
import site from './site.json';
import { link } from './nav';

const has = (file: string) => existsSync(join(process.cwd(), 'public', file));

/** Address of the résumé, or an empty string until the PDF is in public/. */
export const resumeLink = () => (has(site.resumeFile) ? link(site.resumeFile) : '');

/** Address of a portrait saved as public/photo.webp, .jpg or .png, or an empty string for initials. */
export function photoLink() {
  const file = ['photo.webp', 'photo.jpg', 'photo.png'].find(has);
  return file ? link(file) : '';
}

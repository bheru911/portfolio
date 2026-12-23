// Stops a production build that visitors couldn't use or that leaks internal names.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const problems = [];

const { contact, resumeFile } = JSON.parse(readFileSync(join(root, 'src/data/site.json'), 'utf8'));
if (!Object.values(contact).some(Boolean) && !process.env.ALLOW_NO_CONTACT) {
  problems.push('No contact details. Add an email, phone, LinkedIn or GitHub link in src/data/site.json.');
}
for (const key of ['linkedin', 'github']) {
  if (contact[key] && !contact[key].startsWith('https://')) problems.push(`contact.${key} should be a full https:// link.`);
}
if (contact.phone && !contact.phone.startsWith('+')) problems.push('contact.phone should start with a country code, such as +91.');
if (/@nvidia\.com$/i.test(contact.email)) problems.push('contact.email is a work address. Use a personal one.');

// The site links the résumé by name, so a PDF under any other name would be public but unlinked.
for (const name of readdirSync(join(root, 'public'))) {
  if (/\.pdf$/i.test(name) && name !== resumeFile) problems.push(`public/${name} isn't linked. Rename it to ${resumeFile}, or change resumeFile in src/data/site.json.`);
}

// Shapes that only appear in internal material: hosts, account IDs, ticket keys, tokens.
const internal = /\.nvidia\.com|nvcr\.io|\b\d{12,}\b|\barn:aws|\b[A-Z]{4,}-\d{2,}\b|glpat-|hvs\.|docs\.google\.com/;
for (const entry of readdirSync(join(root, 'src'), { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const hit = readFileSync(file, 'utf8').match(internal);
  if (hit) problems.push(`${file.replace(root, '')} contains "${hit[0]}", which looks internal.`);
}

if (problems.length) {
  console.error(`Build stopped:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}

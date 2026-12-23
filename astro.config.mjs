import { defineConfig } from 'astro/config';

// Set `site` to the public address before launch, e.g. 'https://example.com'.
// When hosting in a sub-folder (GitHub project pages), also set `base`.
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
});

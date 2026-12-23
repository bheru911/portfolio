import { defineConfig } from 'astro/config';

// Together these are the public address: https://bheru911.github.io/portfolio/
// `base` is the repository name. Remove it if the site moves to the root of a domain.
export default defineConfig({
  site: 'https://bheru911.github.io',
  base: '/portfolio',
  output: 'static',
  devToolbar: { enabled: false },
});

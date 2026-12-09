// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://roserender.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

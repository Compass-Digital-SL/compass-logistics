import { defineConfig } from 'astro/config';

// Vercel provides the production domain at build time, so canonical and
// Open Graph URLs stay right if a custom domain is added later.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'compass-logistics.vercel.app';

export default defineConfig({
  site: `https://${host}`,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});

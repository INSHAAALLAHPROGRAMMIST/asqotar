import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://asqotar.uz',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});

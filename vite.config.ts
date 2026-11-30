import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { brandFor, type Brand } from './src/lib/brand';

// Shown at the bottom of the More page, so people can say which version they're on.
const version = (JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }).version;
function commit(): string {
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return 'local';
  }
}

const LIVE_ICONS = [
  'favicon.svg',
  'apple-touch-icon.png',
  'pwa-192x192.png',
  'pwa-512x512.png',
  'pwa-maskable-512x512.png',
];
const icon = (brand: Brand, file: string) => file.replace(/(\.[a-z]+)$/, `${brand.iconSuffix}$1`);

/** index.html: the right favicon, Apple icon, title and status-bar colour for this build. */
function brandHtml(brand: Brand): Plugin {
  return {
    name: 'brand-html',
    transformIndexHtml: (html) =>
      html
        .replace('href="/favicon.svg"', `href="/${icon(brand, 'favicon.svg')}"`)
        .replace('href="/apple-touch-icon.png"', `href="/${icon(brand, 'apple-touch-icon.png')}"`)
        .replace('<title>Trip Planner</title>', `<title>${brand.name}</title>`)
        .replace(
          '<meta name="apple-mobile-web-app-title" content="Trip Planner" />',
          `<meta name="apple-mobile-web-app-title" content="${brand.shortName}" />`,
        )
        .replace(
          '<meta name="theme-color" content="#0f766e" />',
          `<meta name="theme-color" content="${brand.statusBar}" />`,
        ),
  };
}

export default defineConfig(({ mode }) => {
  // The live project wears the real logo and name; everything else wears the test ones.
  const brand = brandFor(loadEnv(mode, process.cwd(), 'VITE_').VITE_FIREBASE_PROJECT_ID);
  return {
    define: {
      __APP_VERSION__: JSON.stringify(version),
      __APP_COMMIT__: JSON.stringify(commit()),
      __APP_BUILT_AT__: JSON.stringify(new Date().toISOString()),
    },
    plugins: [
      react(),
      tailwindcss(),
      brandHtml(brand),
      VitePWA({
        // Ask before swapping in a new version, so nobody loses a half-typed expense.
        registerType: 'prompt',
        injectRegister: false,
        includeAssets: [icon(brand, 'favicon.svg'), icon(brand, 'apple-touch-icon.png')],
        manifest: {
          name: brand.name,
          short_name: brand.shortName,
          description:
            'Plan a trip with other families, track expenses offline and share the costs.',
          lang: 'en-IN',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          orientation: 'portrait',
          background_color: '#f8fafc',
          theme_color: brand.statusBar,
          icons: [
            { src: icon(brand, 'pwa-192x192.png'), sizes: '192x192', type: 'image/png' },
            { src: icon(brand, 'pwa-512x512.png'), sizes: '512x512', type: 'image/png' },
            {
              src: icon(brand, 'pwa-maskable-512x512.png'),
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,webmanifest}'],
          // Each site keeps only its own icon set offline.
          globIgnores: brand.test ? LIVE_ICONS : LIVE_ICONS.map((f) => icon(brandFor(''), f)),
          navigateFallback: '/index.html',
          // Firebase Auth's redirect handler must reach the network, never the SPA fallback.
          navigateFallbackDenylist: [/^\/__\//],
          cleanupOutdatedCaches: true,
        },
      }),
    ],
    build: {
      target: 'es2022',
      rolldownOptions: {
        output: {
          // Vendor code changes rarely; keeping it separate keeps app updates small on mobile data.
          codeSplitting: {
            groups: [
              { name: 'firebase', test: /node_modules[\\/](@firebase|firebase)[\\/]/ },
              {
                name: 'react',
                test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
              },
            ],
          },
        },
      },
      // Firebase (Auth + Firestore with offline cache) is one large, rarely-changing chunk.
      chunkSizeWarningLimit: 700,
    },
  };
});

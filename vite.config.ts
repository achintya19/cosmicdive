import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;
const GA_PLACEHOLDER_IDS = new Set(['G-XXXXXXXXXX', 'G-YOUR_ID_HERE']);

function resolveGaMeasurementId(mode: string, rootDir: string): string | null {
  const env = loadEnv(mode, rootDir, '');
  const raw = env.VITE_GA_MEASUREMENT_ID || process.env.VITE_GA_MEASUREMENT_ID || '';
  const trimmed = raw.trim().toUpperCase();
  if (!GA_MEASUREMENT_ID_PATTERN.test(trimmed) || GA_PLACEHOLDER_IDS.has(trimmed)) {
    return null;
  }
  return trimmed;
}

function discoverMpaInputs(rootDir: string): Record<string, string> {
  const inputs: Record<string, string> = {
    main: path.resolve(rootDir, 'index.html'),
  };

  const topLevelPages = [
    'explore',
    'sky-tonight',
    'star-map',
    'iss-live',
    'moon-phase',
    'solar-system-3d',
    'space-club',
    'universe-origin',
    'celestial-bodies',
    'missions',
    'solar-system',
    'deep-universe',
    'observatories',
    'human-spaceflight',
    'timeline',
  ];

  for (const slug of topLevelPages) {
    const file = path.resolve(rootDir, slug, 'index.html');
    if (fs.existsSync(file)) {
      inputs[slug] = file;
    }
  }

  const topicsDir = path.resolve(rootDir, 'topics');
  if (fs.existsSync(topicsDir)) {
    for (const entry of fs.readdirSync(topicsDir, {withFileTypes: true})) {
      if (!entry.isDirectory()) continue;
      const file = path.resolve(topicsDir, entry.name, 'index.html');
      if (fs.existsSync(file)) {
        inputs[`topic-${entry.name}`] = file;
      }
    }
  }

  return inputs;
}

export default defineConfig(({command, mode}) => {
  const gaMeasurementId = resolveGaMeasurementId(mode, __dirname);

  return {
    appType: 'mpa' as const,
    optimizeDeps: {
      entries: ['index.html'],
    },
    plugins: [
      react(),
      tailwindcss(),
      // Supports overriding the embedded Google tag (G-PDGCYSLZ31) via VITE_GA_MEASUREMENT_ID
      // without ever injecting duplicate gtag.js scripts.
      {
        name: 'inject-google-tag',
        transformIndexHtml(html: string) {
          const hasEmbeddedTag = html.includes('googletagmanager.com/gtag/js');
          if (hasEmbeddedTag) {
            if (gaMeasurementId && gaMeasurementId !== 'G-PDGCYSLZ31') {
              return html.replace(/G-PDGCYSLZ31/g, gaMeasurementId);
            }
            return html;
          }
          const activeId = gaMeasurementId ?? 'G-PDGCYSLZ31';
          return {
            html,
            tags: [
              {
                tag: 'script',
                attrs: {
                  async: true,
                  src: `https://www.googletagmanager.com/gtag/js?id=${activeId}`,
                },
                injectTo: 'head-prepend',
              },
              {
                tag: 'script',
                children: [
                  'window.dataLayer = window.dataLayer || [];',
                  'function gtag(){dataLayer.push(arguments);}',
                  "gtag('js', new Date());",
                  `gtag('config', '${activeId}');`,
                ].join('\n'),
                injectTo: 'head-prepend',
              },
            ],
          };
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: command === 'build' ? discoverMpaInputs(__dirname) : undefined,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

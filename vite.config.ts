import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import {
  buildSitemapXml,
  discoverPageEntries,
  writeSitemap,
} from './scripts/generate-sitemap.mjs';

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
  const inputs: Record<string, string> = {};
  for (const entry of discoverPageEntries(rootDir)) {
    const key =
      entry.routePath === '/'
        ? 'main'
        : entry.routePath.replace(/^\/|\/$/g, '').replace(/\//g, '-');
    inputs[key] = entry.filePath;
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
      // Automatically regenerates public/sitemap.xml on every production build and
      // serves an always-fresh /sitemap.xml in dev whenever pages are added or removed.
      {
        name: 'auto-generate-sitemap',
        buildStart() {
          if (command === 'build') {
            writeSitemap({rootDir: __dirname});
          }
        },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/sitemap.xml') {
              const {xml} = buildSitemapXml(__dirname);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.end(xml);
              return;
            }
            next();
          });
        },
      },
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

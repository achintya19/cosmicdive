import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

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

export default defineConfig(() => {
  return {
    appType: 'mpa' as const,
    plugins: [
      react(),
      tailwindcss(),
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
        input: discoverMpaInputs(__dirname),
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

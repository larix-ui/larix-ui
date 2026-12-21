import react from '@vitejs/plugin-react';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

import pkg from './package.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
    }),
  ],
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: 'lx-[local]',
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/core/index.ts'),
        app: resolve(__dirname, 'src/app/index.ts'),
        charts: resolve(__dirname, 'src/charts/index.ts'),
        fonts: resolve(__dirname, 'src/fonts/index.ts'),
        map: resolve(__dirname, 'src/map/index.ts'),
        markdown: resolve(__dirname, 'src/markdown/index.ts'),
        pdf: resolve(__dirname, 'src/pdf/index.ts'),
      },
      name: 'CombatCommandComponents',
      formats: ['es'],
      cssFileName: 'index',
    },
    rollupOptions: {
      external: [
        ...Object.keys(pkg.dependencies),
        ...Object.keys(pkg.peerDependencies),
      ].map((name) => new RegExp(`^${name}(/.*)?$`)),
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});

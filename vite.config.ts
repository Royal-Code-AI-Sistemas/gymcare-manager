import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

const dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.json',
      insertTypesEntry: true,
      // rollupTypes nao suporta multiplos entries: com dois entrypoints o dts precisa emitir
      // um .d.ts por modulo, e o dist/panel.d.ts e gerado pelo propio insertTypesEntry.
      rollupTypes: false,
    }),
  ],
  build: {
    lib: {
      // Dois entrypoints: o raiz (primitivas genericas, graficos, tabelas) e `panel` (o design
      // system dos paineis). Sao contratos diferentes; ver o cabecalho de src/panel/index.ts.
      entry: {
        index: resolve(dirname, 'src/index.ts'),
        panel: resolve(dirname, 'src/panel.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        /^@radix-ui\/.*/,
      ],
    },
    sourcemap: true,
  },
})

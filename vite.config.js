// Vite配置文件 - 用于使用npm包方式
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import noStrictPlugin from './vite-plugin-no-strict.js';

export default defineConfig({
  plugins: [
    noStrictPlugin(), // 先处理，移除严格模式
    nodePolyfills({
      // 包含所有 Node.js polyfills
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
      // 包含 Module polyfill
      protocolImports: true,
    })
  ],
  server: {
    port: 8872,
    open: true
  },
  optimizeDeps: {
    // 包含OCR包进行预构建
    include: ['@paddlejs-models/ocr'],
    esbuildOptions: {
      target: 'es2015'
    }
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
      include: [/node_modules/],
      strictRequires: false,
      // 禁用严格模式检查
      esmExternals: false
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'paddlejs-core': ['@paddlejs/paddlejs-core'],
          'paddlejs-backend': ['@paddlejs/paddlejs-backend-webgl'],
          'ocr-model': ['@paddlejs-models/ocr']
        },
        format: 'es',
        strict: false
      },
      // 禁用严格模式
      strictDeprecations: false
    },
    target: 'es2015',
    minify: false
  },
  define: {
    'process.env': {},
    'global': 'globalThis'
  },
  resolve: {
    alias: {
      'process': 'process/browser'
    },
    // 确保正确处理 CommonJS 模块
    dedupe: ['@paddlejs-models/ocr']
  }
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { siteRegistryPlugin } from './scripts/registry-plugin';

export default defineConfig({
  plugins: [react(), siteRegistryPlugin()],
  base: './',
  server: {
    watch: { ignored: ['**/artifacts/**', '**/.runtime/**', '**/test-results/**', '**/playwright-report/**'] },
  },
  optimizeDeps: {
    entries: ['index.html'],
    include: [
      'three',
      'three/addons/postprocessing/EffectComposer.js',
      'three/addons/postprocessing/RenderPass.js',
      'three/addons/postprocessing/UnrealBloomPass.js',
      'three/addons/postprocessing/OutputPass.js',
      'three/addons/postprocessing/ShaderPass.js',
      'three/addons/shaders/FXAAShader.js',
    ],
  },
  build: {
    outDir: 'site/proworks', emptyOutDir: true,
    rollupOptions: { output: { manualChunks(id) {
      if (id.includes('/node_modules/three/build/three.core')) return 'three-core';
      if (id.includes('/node_modules/three/build/')) return 'three-renderer';
      if (id.includes('/node_modules/three/examples/')) return 'three-effects';
    } } },
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { UserConfig } from 'vite';
import type { ProxyOptions } from 'vite';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['lucide-react']
  },
  build: {
    cssMinify: true,
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'radix-toolkit': ['@radixdlt/radix-dapp-toolkit']
        }
      }
    },
    minify: 'esbuild',
    target: 'esnext'
  },
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'https://admin.cvxlab.net',
        changeOrigin: true,
        secure: true,
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.log('proxy error', err);
          });

          proxy.on('proxyReq', (_proxyReq, req) => {
            console.log('Sending Request:', {
              method: req.method,
              url: req.url
            });
          });

          proxy.on('proxyRes', (proxyRes, req) => {
            console.log('Received Response:', {
              method: req.method,
              url: req.url,
              status: proxyRes.statusCode
            });
          });
        }
      } as ProxyOptions
    }
  }
}) satisfies UserConfig;

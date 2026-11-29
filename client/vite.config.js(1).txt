import { defineConfig } from 'vite';

export default defineConfig({
  base: './',

  envDir: '../',
  server: {
    allowedHosts: [
      'swoosh-hardhat-dazzling.ngrok-free.dev'
    ],
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
    hmr: {
      clientPort: 443,
    },
  },
});
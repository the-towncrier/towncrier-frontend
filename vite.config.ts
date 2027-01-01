import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sentryVitePlugin } from '@sentry/vite-plugin';

// Set on Vercel only; without it the build uploads nothing and emits no source maps.
const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;

// Story videos and photos live in the Neon "media" bucket (vercel.json rewrites the same paths).
const MEDIA_ORIGIN = 'https://br-silent-bonus-bg3aahlv.storage.c-9.eu-central-1.aws.neon.tech';
// Admin uploads are per environment: local development reads the Staging bucket.
const UPLOADS_ORIGIN = 'https://br-soft-art-bge2bqsf.storage.c-9.eu-central-1.aws.neon.tech';
const mediaProxy = { target: MEDIA_ORIGIN, changeOrigin: true, rewrite: (path: string) => `/media${path}` };

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    sentryAuthToken &&
      sentryVitePlugin({
        org: 'the-towncrier',
        project: 'towncrier-frontend',
        authToken: sentryAuthToken,
        release: { name: process.env.VERCEL_GIT_COMMIT_SHA },
        sourcemaps: { delete: true },
        telemetry: false,
      }),
  ],
  esbuild:
    command === 'build'
      ? // console.error and console.warn stay in production
        { drop: ['debugger'], pure: ['console.log', 'console.info', 'console.debug'] }
      : {},
  build: {
    sourcemap: sentryAuthToken ? 'hidden' : false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3000,
    proxy: { '/Videos': mediaProxy, '/images/': mediaProxy, '/uploads/': { ...mediaProxy, target: UPLOADS_ORIGIN } },
  },
  preview: {
    proxy: { '/Videos': mediaProxy, '/images/': mediaProxy },
  },
}));

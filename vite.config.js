import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';
import { processChatRequest } from './api/_chatCore.js';

function localChatMiddleware(apiKey, preferredModel) {
  return async (req, res, next) => {
    if (!req.url || req.url.split('?')[0] !== '/api/chat') {
      return next();
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'Method Not Allowed' }));
      return;
    }

    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 32768) {
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const parsed = raw ? JSON.parse(raw) : {};
        const result = await processChatRequest(parsed, apiKey, preferredModel);
        res.statusCode = result.status;
        res.end(JSON.stringify(result.payload));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid JSON body.' }));
      }
    });
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const groqApiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY || '';
  const groqModel = env.GROQ_MODEL || process.env.GROQ_MODEL || '';

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        devOptions: { enabled: true },
        includeAssets: [
          'favicon.svg',
          'images/branding/apple-touch-icon.png',
          'images/branding/pwa-192x192.png',
          'images/branding/pwa-512x512.png',
          'images/branding/pwa-maskable-512x512.png',
        ],
        manifest: {
          name: 'VK Products | NAVJEEVAN',
          short_name: 'VK Products',
          description:
            "VK Products presents NAVJEEVAN — a traditional Ayurvedic herbal lehyam preparation inspired by India's rich botanical heritage.",
          start_url: '/',
          display: 'standalone',
          background_color: '#FAF6ED',
          theme_color: '#082D22',
          lang: 'en',
          scope: '/',
          icons: [
            {
              src: '/images/branding/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: '/images/branding/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: '/images/branding/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,webp,png}'],
          cleanupOutdatedCaches: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
      {
        name: 'vk-local-chat-api',
        configureServer(server) {
          server.middlewares.use(localChatMiddleware(groqApiKey, groqModel));
        },
        configurePreviewServer(server) {
          server.middlewares.use(localChatMiddleware(groqApiKey, groqModel));
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion', 'gsap'],
            swiper: ['swiper'],
          },
        },
      },
    },
  };
});

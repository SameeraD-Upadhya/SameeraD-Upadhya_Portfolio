import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function htmlEnvPlugin(siteUrl: string): Plugin {
  return {
    name: 'html-env-site-url',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl.replace(/\/$/, ''));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || 'https://sameerad-upadhya.vercel.app';

  return {
    plugins: [react(), tailwindcss(), htmlEnvPlugin(siteUrl)],
    server: {
      port: 5188,
      strictPort: true,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react';
            }
            if (id.includes('node_modules/framer-motion')) {
              return 'framer-motion';
            }
          },
        },
      },
    },
  };
});

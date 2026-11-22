import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ isSsrBuild }) => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks: isSsrBuild
            ? undefined
            : (id: string) => {
                if (!id.includes('node_modules')) return undefined;
                if (id.includes('/three/')) return 'vendor-three';
                if (id.includes('/react-dom/') || id.includes('/react/')) return 'vendor-react';
                if (id.includes('/motion/') || id.includes('/framer-motion/')) return 'vendor-motion';
                if (id.includes('/@supabase/')) return 'vendor-supabase';
                if (id.includes('/lucide-react/')) return 'vendor-icons';
                return undefined;
              },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

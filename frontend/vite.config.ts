import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  // Load environment variables from .env files
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(),  tailwindcss()],
    server: {
      host: '0.0.0.0',
      port: 3001,
      watch: { usePolling: true },
    },
    // CRITICAL: Define the environment variables you want to inject here.
    define: {
      // Injects the variable from docker-compose or .env files into the bundle
      'import.meta.env.VITE_API_URL': JSON.stringify(env.VITE_API_URL || 'http://localhost:3000/api'),
    },
  };
});

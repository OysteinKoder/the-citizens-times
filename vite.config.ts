import { defineConfig } from "vitest/config";
import preact from "@preact/preset-vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact()],
  test: {
    environment: "happy-dom",
    // Fake values so module-load-time createClient() works without a local .env
    env: {
      VITE_PUBLIC_SUPABASE_URL: "http://localhost:54321",
      VITE_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY: "test-publishable-key",
    },
    // Inline preact/react-query/etc so they go through Vite's react->preact/compat
    // alias instead of Node-resolving real React (which breaks hooks)
    server: {
      deps: {
        inline: [
          /node_modules\/(preact(-iso)?|@preact|@tanstack|@testing-library)\//,
        ],
      },
    },
  },
});

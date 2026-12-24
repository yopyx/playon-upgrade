import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    test: {
      environment: "jsdom",
      setupFiles: "./tests/setup.ts",
      clearMocks: true,
      restoreMocks: true,
    },
    server: {
      proxy: {
        "/api": {
          target:
            env.VITE_ENVIRONMENT === "production"
              ? "https://playon-auth.runasp.net"
              : "http://localhost:7117",
          changeOrigin: true,
        },
        "/user_profile": {
          target:
            env.VITE_ENVIRONMENT === "production"
              ? "https://playon-auth.runasp.net"
              : "http://localhost:7117",
          changeOrigin: true,
        },
      },
    },
  };
});

/* Standard TanStack Start + Vite config for Vercel deployment */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tanstackStart({
      server: { entry: "src/server.ts" },
    }),
    react(),
    viteTsConfigPaths(),
    tailwindcss(),
  ],
  server: {
    port: 3000,
  },
});
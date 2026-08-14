import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  server: {
    port: 8080,
  },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      // This repo keeps its source files at the project root (no `src/`
      // wrapper folder) — point the plugin at "." instead of its "src"
      // default so it finds ./routes, ./routeTree.gen.ts, etc. as-is.
      srcDirectory: ".",
    }),
    viteReact(),
  ],
});

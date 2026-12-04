
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { ViteEjsPlugin } from "vite-plugin-ejs";

export default defineConfig({
  base: "/NexaTech_Web/",
  plugins: [ViteEjsPlugin()],
  server: { port: 5173, open: true },
  preview: { port: 4173 },
  root: ".",
  build: {
    outDir: "dist",
    sourcemap: true,
    rollupOptions: {
      input: {
        home: resolve("index.html"),
        services: resolve("services.html"),
        cases: resolve("case-studies.html"),
        contact: resolve("contact.html")
      }
    }
  }
});

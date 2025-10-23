import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0", // ✅ allows all interfaces (important)
    port: 8080,
    strictPort: false, // ✅ allows fallback port if 8080 is busy
    allowedHosts: [
      "localhost",
      "0.0.0.0",
      "127.0.0.1",
      ".csb.app", // ✅ wildcard for all CodeSandbox subdomains
      "csb.app",
      "hvqfz3-8080.csb.app", // ✅ explicitly add your host if needed
      "all", // ✅ fully open (for sandbox only)
    ],
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(
    Boolean
  ),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

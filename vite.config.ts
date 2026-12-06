// vite.config.ts
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" }, // keep your SSR error wrapper
    }),
    netlify(), // must be after tanstackStart()
    viteReact(),
  ],
});









// // @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// // or the app will break with duplicate plugins:
// //   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
// //     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
// //     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// // Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// // the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// // hosting already compresses at the edge.
// // You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
// import { defineConfig } from "@lovable.dev/vite-tanstack-config";
// import netlify from "@netlify/vite-plugin-tanstack-start";

// export default defineConfig({
//   cloudflare: false,
//   tanstackStart: {
//     // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
//     // nitro/vite builds from this
//     server: { entry: "server" },
//   },
//   vite: {
//     optimizeDeps: {
//       exclude: ["maplibre-gl"],
//     },
//     ssr: {
//       noExternal: ["maplibre-gl"],
//     },
//     plugins: [netlify()],
//   },
// });

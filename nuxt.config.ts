import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  devtools: { enabled: true },

  colorMode: {
    preference: "dark",
    fallback: "dark",
  },

  runtimeConfig: {
    // Private keys (server-side only)
    sessionSecret:
      process.env.SESSION_SECRET || "default-secret-change-in-production",
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { env } from "node:process";

export default defineConfig(({ mode }) => {
  if (mode === "production" && !env.VITE_API_URL?.trim()) {
    throw new Error("VITE_API_URL wajib dikonfigurasi untuk production build.");
  }

  return {
    plugins: [react(), tailwindcss()],
  };
});

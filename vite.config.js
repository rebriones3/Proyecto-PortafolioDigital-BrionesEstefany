import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // El sitio se publica en Vercel, en la raíz del dominio
  base: "/",
  plugins: [tailwindcss()],
});

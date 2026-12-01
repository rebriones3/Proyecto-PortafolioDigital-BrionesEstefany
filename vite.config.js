import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages publica el sitio en /<nombre-del-repo>/
  base: "/Proyecto-PortafolioDigital-BrionesEstefany/",
  plugins: [tailwindcss()],
});

# Portafolio · Ruth Estefany Briones

Hecho con **Vite** + **Tailwind CSS v4** + JavaScript.

## Cómo trabajar

```bash
npm install        # solo la primera vez (instala Vite y Tailwind)
npm run dev        # abre la página en http://localhost:5173 y se recarga sola al guardar
npm run build      # crea la versión final en /dist
npm run imagenes   # convierte fotos de /originales a WebP liviano en /public/img
```

## Dónde está cada cosa

| Archivo / carpeta | Qué contiene |
| --- | --- |
| `index.html` | Todo el contenido y las clases de Tailwind |
| `src/style.css` | Colores, fuentes, modo oscuro y componentes (`.btn`, `.card`, `.eyebrow`) |
| `src/main.js` | Menú, modo oscuro, carrusel y animaciones |
| `public/img`, `public/videos` | Fotos y videos que usa la página |
| `originales/` | Fotos originales pesadas (no se suben a GitHub) |
| Vercel | Publica la página sola en cada `git push` (compila con `npm run build`, carpeta `dist`) |

## Agregar una foto nueva al carrusel

1. Copia la foto a `originales/`.
2. Agrégala a la lista `fotos` en `scripts/optimizar-imagenes.mjs` y ejecuta `npm run imagenes`.
3. En `index.html`, copia un `<li>` del carrusel y cambia `src`, `alt` y los textos.

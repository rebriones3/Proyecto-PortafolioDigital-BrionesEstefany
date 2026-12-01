// Convierte las fotos originales (pesadas) a WebP liviano para la web.
// Uso: coloca la foto en /originales y ejecuta "npm run imagenes".
// Las versiones optimizadas quedan en /public/img.
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const ENTRADA = "originales";
const SALIDA = "public/img";

// nombre original -> [nombre final, ancho máximo en px]
const fotos = {
  "estefi3.png": ["estefi", 900],
  "IMG_2973.JPG.jpeg": ["comunicaciones-nacional", 1600],
  "IMG_7482.JPG.jpeg": ["de-viaje", 1600],
  "IMG_6324.jpg": ["editando-videos", 1600],
  "IMG_6712.JPG.jpeg": ["comunicaciones-distrito", 1600],
};

await mkdir(SALIDA, { recursive: true });
const disponibles = new Set(await readdir(ENTRADA));

for (const [original, [nombre, ancho]] of Object.entries(fotos)) {
  if (!disponibles.has(original)) {
    console.warn(`⚠️  No encontré ${original}, lo salto.`);
    continue;
  }
  const destino = path.join(SALIDA, `${nombre}.webp`);
  const info = await sharp(path.join(ENTRADA, original))
    .rotate() // respeta la orientación de la cámara
    .resize({ width: ancho, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(destino);
  console.log(`✅ ${original} -> ${destino} (${Math.round(info.size / 1024)} KB)`);
}

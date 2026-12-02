// Genera las imágenes responsivas del rediseño (AVIF + WebP por ancho).
// Uso manual (no corre en el build): pnpm images
// Fuentes: design/img/. Salida: public/productos/, public/redes/ y public/marca/.
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'design', 'img');
const OUT_PRODUCTOS = path.join(ROOT, 'public', 'productos');
const OUT_REDES = path.join(ROOT, 'public', 'redes');
const OUT_MARCA = path.join(ROOT, 'public', 'marca');

// Logo de la marca (navegación y banda de marca). Se exporta con más calidad.
const LOGO = 'logo-marca.png';
const ANCHOS_LOGO = [96, 192, 324];

// Recortes transparentes de producto: hero, swatches, cards y cierre.
const PRODUCTOS = {
  bocachico: 'productos/bocachico-v4.png',
  bagre: 'productos/bagre-v2.png',
  'mojarra-roja': 'productos/mojarra_roja-v2.png',
  'mojarra-negra': 'productos/mojarra_negra-v2.png',
  cachama: 'productos/cachama-v2.png',
};
const ANCHOS_PRODUCTO = [160, 480, 800, 1200, 1600];

// Fotos del sitio anterior usadas en "Síguenos" y testimonios.
const REDES = {
  bagre: 'product-bagre.jpg',
  bocachico: 'product-bocachico.jpg',
  mojarra: 'product-mojarra.jpg',
  nosotros: 'image-about.jpg',
  'hero-rio': 'image-hero.jpg',
  'cliente-1': 'testimonial-1.jpg',
  'cliente-2': 'testimonial-2.jpg',
  'cliente-3': 'testimonial-3.jpg',
};
const ANCHOS_REDES = [400, 800];

async function guardar(base, destino, ancho, { avif, webp }) {
  const redimensionada = base.clone().resize({ width: ancho, withoutEnlargement: true });
  await Promise.all([
    redimensionada.clone().avif({ quality: avif, effort: 5 }).toFile(`${destino}.avif`),
    redimensionada.clone().webp({ quality: webp, effort: 6, alphaQuality: 100 }).toFile(`${destino}.webp`),
  ]);
}

async function main() {
  await mkdir(OUT_PRODUCTOS, { recursive: true });
  await mkdir(OUT_REDES, { recursive: true });
  await mkdir(OUT_MARCA, { recursive: true });

  const logo = await sharp(path.join(SRC, LOGO)).ensureAlpha().trim({ threshold: 8 }).png().toBuffer();
  await Promise.all(
    ANCHOS_LOGO.map((ancho) =>
      guardar(sharp(logo), path.join(OUT_MARCA, `logo-${ancho}`), ancho, { avif: 70, webp: 90 }),
    ),
  );
  console.log(`logo → ${ANCHOS_LOGO.join(', ')}`);

  for (const [nombre, archivo] of Object.entries(PRODUCTOS)) {
    // trim() quita el margen transparente para que todos los peces ocupen su caja.
    const { data, info } = await sharp(path.join(SRC, archivo))
      .ensureAlpha()
      .trim({ threshold: 8 })
      .png()
      .toBuffer({ resolveWithObject: true });
    const base = sharp(data);
    const anchos = ANCHOS_PRODUCTO.filter((ancho) => ancho <= info.width);
    await Promise.all(
      anchos.map((ancho) =>
        guardar(base, path.join(OUT_PRODUCTOS, `${nombre}-${ancho}`), ancho, { avif: 60, webp: 82 }),
      ),
    );
    console.log(`${nombre}: ${info.width}x${info.height} → ${anchos.join(', ')}`);
  }

  for (const [nombre, archivo] of Object.entries(REDES)) {
    const base = sharp(path.join(SRC, archivo)).rotate();
    await Promise.all(
      ANCHOS_REDES.map((ancho) =>
        guardar(base, path.join(OUT_REDES, `${nombre}-${ancho}`), ancho, { avif: 55, webp: 80 }),
      ),
    );
    console.log(`${nombre} → ${ANCHOS_REDES.join(', ')}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

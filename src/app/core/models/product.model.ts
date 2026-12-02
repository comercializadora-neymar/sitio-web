/** Origen del pescado: capturado en el río Magdalena o criado en cultivo piscícola. */
export type ProductOrigin = 'rio' | 'cultivo';

/** Talla de venta. El precio es por kilo y depende del peso de cada pescado. */
export interface ProductSize {
  label: 'Pequeño' | 'Mediano' | 'Grande';
  /** Rango de peso por pescado, p. ej. '150–250 g'. */
  weightRange: string;
  /** Precio por kilo en COP. */
  pricePerKg: number;
}

/**
 * Recorte transparente del producto, exportado por `pnpm images` como
 * `${basePath}-${ancho}.avif|webp` en cada ancho de `widths`.
 */
export interface ProductCutout {
  basePath: string;
  widths: readonly number[];
  /** Ancho / alto del recorte, para reservar el espacio y evitar saltos (CLS). */
  aspectRatio: number;
}

/** Colores del producto en el hero: clases de Tailwind (se escriben completas para que Tailwind las detecte). */
export interface ProductTheme {
  /** Fondo, p. ej. 'bg-v-azul'. */
  background: string;
  /** Palabra gigante, p. ej. 'text-v-amarillo'. */
  word: string;
  /** Texto sobre el fondo con contraste AA, p. ej. 'text-white' o 'text-v-tinta'. */
  text?: string;
  /** Borde del cuadrito seleccionado, p. ej. 'outline-white'. */
  outline?: string;
}

export interface Product {
  name: string;
  description: string;
  image: string;
  imageAlt?: string;
  weight: string;
  season: string;
  /** Precio por kilo de la talla más grande. Es el que usa el JSON-LD de SEO. */
  price: number;
  availability: string;
  /** Identificador para URLs y anclas, p. ej. 'mojarra-roja'. */
  slug?: string;
  origin?: ProductOrigin;
  /** Presentación de venta, p. ej. 'Entero · limpio y escamado'. */
  presentation?: string;
  /** Descripción de una línea para la tarjeta del catálogo. */
  shortDescription?: string;
  sizes?: readonly ProductSize[];
  cutout?: ProductCutout;
  theme?: ProductTheme;
}

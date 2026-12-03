import { SeoConfig } from './seo-config.model';

/** Colores de la cabecera de la página (clases de Tailwind escritas completas). */
export interface InfoPageTheme {
  /** Fondo, p. ej. 'bg-v-azul'. */
  background: string;
  /** Texto con contraste AA sobre el fondo, p. ej. 'text-white' o 'text-v-tinta'. */
  text: string;
}

export interface InfoPage {
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  seo: SeoConfig;
  theme?: InfoPageTheme;
}

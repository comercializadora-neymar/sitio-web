import { inject, Injectable, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SeoConfig } from '../models/seo-config.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  // Signal para rastrear el estado actual del SEO si fuera necesario
  currentSeo = signal<SeoConfig | null>(null);

  private readonly siteUrl = 'https://comercializadora-neymar.com';

  private readonly companySchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Comercializadora NEYMAR',
    description:
      'Del Magdalena a tu mesa. 🐟 Lo mejor del pescado de Magangué con el sello de Comercializadora NEYMAR. ¡Fresco, sostenible y tradicional!',
    url: this.siteUrl,
    logo: `${this.siteUrl}/logo-raw.png`,
    image: `${this.siteUrl}/logo-raw.png`,
    email: 'contacto@comercializadora-neymar.com',
    telephone: '+57 314 8058632',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'AVENIDA LA CANDELARIA VIA A YATI Cra. 3 #20-29',
      addressLocality: 'Magangué',
      addressRegion: 'Bolívar',
      addressCountry: 'Colombia',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+57 314 8058632',
      contactType: 'Customer Service',
      availableLanguage: 'Spanish',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '07:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '08:00',
        closes: '12:00',
      },
    ],
    priceRange: '$',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '9.238660550148538',
      longitude: '-74.74254698096729',
    },
    areaServed: {
      '@type': 'State',
      name: 'Bolívar, Colombia',
    },
  };

  private schemas = new Map<string, Record<string, unknown>>();

  /**
   * Actualiza las meta tags SEO dinámicamente.
   * Nota: Estos meta tags sobrescriben los valores por defecto en index.html para SEO dinámico.
   */
  updateSeo(config: SeoConfig) {
    // Validación de inputs
    if (!config.title?.trim()) {
      throw new Error('SEO title is required and cannot be empty');
    }
    if (!config.description?.trim()) {
      throw new Error('SEO description is required and cannot be empty');
    }

    this.currentSeo.set(config);
    this.clearProductSchemas();
    const { title, description, image, keywords, canonical, robots, schema, lang, datePublished, dateModified } = config;

    // Título de la página
    this.titleService.setTitle(`${title.trim()} | Comercializadora Neymar`);

    // Meta tags estándar
    this.metaService.updateTag({ name: 'description', content: description.trim() });
    if (keywords?.trim()) {
      this.metaService.updateTag({ name: 'keywords', content: keywords.trim() });
    }

    // Canonical URL
    if (canonical?.trim()) {
      this.setCanonicalLink(canonical.trim());
    }

    // Robots meta
    if (robots?.trim()) {
      this.metaService.updateTag({ name: 'robots', content: robots.trim() });
    }

    // Language attribute (opcional, para páginas multilingüe)
    if (lang?.trim()) {
      this.metaService.updateTag({ name: 'language', content: lang.trim() });
    }

    // Open Graph (Facebook / LinkedIn)
    this.metaService.updateTag({ property: 'og:title', content: title.trim() });
    this.metaService.updateTag({ property: 'og:description', content: description.trim() });
    if (image?.trim()) {
      this.metaService.updateTag({ property: 'og:image', content: image.trim() });
    }

    // Twitter Cards
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: title.trim() });
    this.metaService.updateTag({ name: 'twitter:description', content: description.trim() });

    // WebPage Schema
    const webPageSchema: Record<string, unknown> = {
      '@type': 'WebPage',
      'name': title.trim(),
      'description': description.trim(),
      'url': canonical?.trim() || this.document.location.href,
    };
    if (datePublished) webPageSchema['datePublished'] = datePublished;
    if (dateModified) webPageSchema['dateModified'] = dateModified;
    this.addStructuredData('webpage', webPageSchema);

    // Structured Data (JSON-LD)
    if (schema) {
      this.addStructuredData('custom', schema as Record<string, unknown>);
    } else {
      // Si la página NO tiene un schema específico (como las legales), 
      // aplicamos el de la empresa para que Google no busque "products" donde no hay.
      this.setCompanySchema();
    }
  }

  /**
   * Establece URL canónica para evitar contenido duplicado.
   */
  setCanonical(url: string) {
    if (!url?.trim()) {
      throw new Error('Canonical URL is required');
    }
    this.setCanonicalLink(url.trim());
  }

  /**
   * Crea o actualiza la etiqueta <link rel="canonical"> en el head.
   */
  private setCanonicalLink(url: string): void {
    let link = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = this.document.createElement('link') as HTMLLinkElement;
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /**
   * Establece directivas de robots (index, follow, etc.).
   */
  setRobots(directives: string) {
    if (!directives?.trim()) {
      throw new Error('Robots directives are required');
    }
    this.metaService.updateTag({ name: 'robots', content: directives.trim() });
  }

  /**
   * Agrega datos estructurados JSON-LD para rich snippets.
   */
  addStructuredData(key: string, schema: Record<string, unknown>) {
    if (!schema) {
      throw new Error('Schema object is required');
    }

    this.schemas.set(key, { '@context': 'https://schema.org', ...schema });
    this.renderSchemas();
  }

  private renderSchemas() {
    const existingScripts = this.document.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach(script => script.remove());

    const schemasArray = Array.from(this.schemas.values());
    if (schemasArray.length === 0) return;

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemasArray.length === 1 ? schemasArray[0] : schemasArray);
    this.document.head.appendChild(script);
  }

  /**
   * Aplica el Schema por defecto de la empresa para mejorar posicionamiento local.
   */
  setCompanySchema() {
    this.addStructuredData('company', this.companySchema);
  }

  /**
   * Genera e inyecta el esquema JSON-LD para preguntas frecuentes (FAQ).
   * @param faqItems Lista de preguntas y respuestas.
   */
  setFaqSchema(faqItems: { question: string, answer: string }[]) {
    const faqSchema = {
      '@type': 'FAQPage',
      'mainEntity': faqItems.map(item => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer
        }
      }))
    };
    this.addStructuredData('faq', faqSchema);
  }

  /**
   * Emite cada producto como un nodo schema.org/Product top-level con `offers` válido.
   * Cumple con los requisitos de Google para rich snippets de productos.
   */
  setProductsSchema(products: Product[]) {
    this.clearProductSchemas();

    const priceValidUntil = new Date();
    priceValidUntil.setFullYear(priceValidUntil.getFullYear() + 1);
    const priceValidUntilIso = priceValidUntil.toISOString().split('T')[0];

    products.forEach((p) => {
      const sku = this.slugify(p.name);
      const productSchema: Record<string, unknown> = {
        '@type': 'Product',
        name: p.name,
        description: p.description,
        image: `${this.siteUrl}${p.image || '/product-default.webp'}`,
        sku,
        category: 'Pescado fresco',
        brand: { '@type': 'Brand', name: 'Comercializadora NEYMAR' },
        offers: {
          '@type': 'Offer',
          price: p.price,
          priceCurrency: 'COP',
          availability:
            p.availability === 'En Stock'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          url: `${this.siteUrl}/#productos`,
          priceValidUntil: priceValidUntilIso,
          seller: { '@type': 'LocalBusiness', name: 'Comercializadora NEYMAR' },
        },
      };
      this.addStructuredData(`product-${sku}`, productSchema);
    });
  }

  private clearProductSchemas(): void {
    for (const key of Array.from(this.schemas.keys())) {
      if (key.startsWith('product-')) {
        this.schemas.delete(key);
      }
    }
  }

  private slugify(value: string): string {
    return value
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}

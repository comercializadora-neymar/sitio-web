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

  // Schema por defecto para Comercializadora Neymar
  private readonly companySchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Comercializadora NEYMAR',
    description:
      'Del Magdalena a tu mesa. 🐟 Lo mejor del pescado de Magangué con el sello de Comercializadora NEYMAR. ¡Fresco, sostenible y tradicional!',
    url: 'https://comercializadora-neymar.com',
    logo: 'https://comercializadora-neymar.com/public/logo-raw.webp',
    image: 'https://comercializadora-neymar.com/public/logo-raw.webp',
    email: 'contacto@comercializadora-neymar.com',
    telephone: '+57 314 8058632',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'AVENIDA LA CANDELARIA VIA A YATI Cra. 3 #20-29',
      addressLocality: 'Magangué',
      addressRegion: 'Bolívar', // Nota: Magangué está en Bolívar, no Magdalena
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
        opens: '06:30',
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Productos de Pescado Fresco',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Pescado del Río Magdalena',
          },
        },
      ],
    },
    paymentAccepted: 'Cash, Credit Card',
    currenciesAccepted: 'COP',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '9.2421', // Coordenadas aproximadas de la zona de Yati/Magangué
      longitude: '-74.7547'
    },
    areaServed: {
      '@type': 'State',
      name: 'Bolívar, Colombia'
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
   * Genera e inyecta el esquema JSON-LD para el catálogo de productos.
   * Combina el esquema base de la empresa con una lista dinámica de ofertas de productos.
   * @param products Lista de productos a incluir en el catálogo.
   */
  setProductsSchema(products: Product[]) {
    const productSchemas = products.map(p => ({
      '@type': 'Offer',
      'itemOffered': {
        '@type': 'Product',
        'name': p.name,
        'description': p.description,
        'image': p.image || 'https://comercializadora-neymar.com/public/product-default.webp',
        'offers': {
          '@type': 'Offer',
          'price': p.price,
          'priceCurrency': 'COP',
          'availability': p.availability === 'En Stock'
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock'
        }
      }
    }));

    const dynamicSchema = {
      ...this.companySchema,
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'Catálogo de Pescado Fresco',
        'itemListElement': productSchemas
      }
    };

    this.addStructuredData('products', dynamicSchema);
  }
}

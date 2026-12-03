import { computed, signal } from '@angular/core';
import { LANDING_PAGES_DATA } from '../data-access/landing.data';

/**
 * Fachada falsa con los datos reales, para las pruebas de componentes del landing.
 * Solo la importan los `.spec.ts`; no usa `vitest` para no afectar el build de la app.
 */
export function createLandingFacadeMock() {
  const items = LANDING_PAGES_DATA.products.items;
  return {
    seo: signal(LANDING_PAGES_DATA.seo),
    hero: signal(LANDING_PAGES_DATA.hero),
    trustBar: signal(LANDING_PAGES_DATA.trustBar),
    products: signal(LANDING_PAGES_DATA.products),
    uses: signal(LANDING_PAGES_DATA.uses),
    howToOrder: signal(LANDING_PAGES_DATA.howToOrder),
    shipping: signal(LANDING_PAGES_DATA.shipping),
    social: signal(LANDING_PAGES_DATA.social),
    testimonials: signal(LANDING_PAGES_DATA.testimonials),
    map: signal(LANDING_PAGES_DATA.map),
    faq: signal(LANDING_PAGES_DATA.faq),
    ctaFinal: signal(LANDING_PAGES_DATA.ctaFinal),
    productItems: signal(items),
    heroProducts: computed(() => items.filter((p) => p.cutout && p.theme)),
    heroIndex: signal(0),
    heroProduct: signal(items[0]),
    selectHeroProduct: (): void => undefined,
    nextHeroProduct: (): void => undefined,
  };
}

/** IntersectionObserver vacío (jsdom no lo trae) para `appFadeInUp`. */
export function stubIntersectionObserver(): void {
  window.IntersectionObserver = class {
    observe(): void {
      return undefined;
    }
    unobserve(): void {
      return undefined;
    }
    disconnect(): void {
      return undefined;
    }
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
}

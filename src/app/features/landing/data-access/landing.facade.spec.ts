import { TestBed } from '@angular/core/testing';
import { LandingFacade } from './landing.facade';
import { LANDING_PAGES_DATA } from './landing.data';

describe('LandingFacade', () => {
    let facade: LandingFacade;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [LandingFacade],
        });
        facade = TestBed.inject(LandingFacade);
    });

    it('should be created', () => {
        expect(facade).toBeTruthy();
    });

    describe('Signals', () => {
        it('should expose hero data', () => {
            expect(facade.hero()).toEqual(LANDING_PAGES_DATA.hero);
        });

        it('should expose about data', () => {
            expect(facade.about()).toEqual(LANDING_PAGES_DATA.about);
        });

        it('should expose products data', () => {
            expect(facade.products()).toEqual(LANDING_PAGES_DATA.products);
        });

        it('should expose services data', () => {
            expect(facade.services()).toEqual(LANDING_PAGES_DATA.services);
        });

        it('should expose seo data', () => {
            expect(facade.seo()).toEqual(LANDING_PAGES_DATA.seo);
        });

        it('should expose map data', () => {
            expect(facade.map()).toEqual(LANDING_PAGES_DATA.map);
        });

        it('should expose faq data', () => {
            expect(facade.faq()).toEqual(LANDING_PAGES_DATA.faq);
        });
    });

    describe('Computed Signals', () => {
        it('should compute productItems correctly', () => {
            expect(facade.productItems()).toEqual(LANDING_PAGES_DATA.products.items);
        });

        it('should compute serviceItems correctly', () => {
            expect(facade.serviceItems()).toEqual(LANDING_PAGES_DATA.services.items);
        });
    });
    describe('Datos de productos', () => {
        const items = LANDING_PAGES_DATA.products.items;

        it('should list the five products of the redesign in hero order', () => {
            expect(items.map((p) => p.name)).toEqual([
                'Bocachico',
                'Bagre',
                'Mojarra roja',
                'Mojarra negra',
                'Cachama',
            ]);
        });

        it('should keep price equal to the largest size price (used by SEO JSON-LD)', () => {
            for (const product of items) {
                const grande = product.sizes?.find((size) => size.label === 'Grande');
                expect(grande?.pricePerKg).toBe(product.price);
            }
        });

        it('should define three sizes sorted from cheapest to most expensive', () => {
            for (const product of items) {
                const prices = product.sizes?.map((size) => size.pricePerKg) ?? [];
                expect(prices).toHaveLength(3);
                expect([...prices].sort((a, b) => a - b)).toEqual(prices);
            }
        });

        it('should give every product an origin, a cutout and a hero theme', () => {
            for (const product of items) {
                expect(['rio', 'cultivo']).toContain(product.origin);
                expect(product.cutout?.basePath).toBe(`/productos/${product.slug}`);
                expect(product.theme?.background).toMatch(/^bg-v-/);
                expect(product.theme?.word).toMatch(/^text-v-/);
            }
        });

        it('should list the ribbon cities, starting with Magangué', () => {
            const cities = facade.trustBar().cities;
            expect(cities[0]).toBe('Magangué');
            expect(cities).toContain('Todo el país');
        });
    });

    describe('Hero', () => {
        it('should start with the first product (Bocachico)', () => {
            expect(facade.heroIndex()).toBe(0);
            expect(facade.heroProduct()?.name).toBe('Bocachico');
        });

        it('should select a product by index', () => {
            facade.selectHeroProduct(2);
            expect(facade.heroProduct()?.name).toBe('Mojarra roja');
        });

        it('should wrap around when going past the last product', () => {
            facade.selectHeroProduct(facade.heroProducts().length - 1);
            facade.nextHeroProduct();
            expect(facade.heroIndex()).toBe(0);
        });

        it('should wrap negative indexes to the end', () => {
            facade.selectHeroProduct(-1);
            expect(facade.heroProduct()?.name).toBe('Cachama');
        });
    });
});

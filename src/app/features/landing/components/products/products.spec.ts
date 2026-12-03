import { ComponentFixture, TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { vi } from 'vitest';
import { Products } from './products';
import { LandingFacade } from '../../data-access/landing.facade';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import { SeoService } from '../../../../core/services/seo.service';

describe('Products', () => {
  let fixture: ComponentFixture<Products>;
  let element: HTMLElement;
  const setProductsSchema = vi.fn();

  beforeEach(async () => {
    window.IntersectionObserver = class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = vi.fn();
    } as unknown as typeof IntersectionObserver;

    const mockLandingFacade = {
      products: signal(LANDING_PAGES_DATA.products),
      productItems: computed(() => LANDING_PAGES_DATA.products.items),
    };

    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [
        { provide: LandingFacade, useValue: mockLandingFacade },
        { provide: SeoService, useValue: { setProductsSchema } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the catalog title as the section heading', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Un pescado para cada antojo');
  });

  it('should render one card per product plus the bulk card', () => {
    const products = LANDING_PAGES_DATA.products.items.length;
    expect(element.querySelectorAll('app-product-card').length).toBe(products);
    expect(element.querySelectorAll('app-bulk-card').length).toBe(1);
  });

  it('should show the season notice', () => {
    expect(element.textContent).toContain(LANDING_PAGES_DATA.products.seasonNotice.title);
  });

  it('should publish the products JSON-LD', () => {
    expect(setProductsSchema).toHaveBeenCalledWith(LANDING_PAGES_DATA.products.items);
  });
});

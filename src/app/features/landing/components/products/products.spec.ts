import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Products } from './products';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { LandingFacade } from '../../data-access/landing.facade';
import { signal, computed } from '@angular/core';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import { vi } from 'vitest';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    // Mock IntersectionObserver
    class MockIntersectionObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = vi.fn();
    }
    window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;

    const mockLandingFacade = {
      products: signal(LANDING_PAGES_DATA.products),
      productItems: computed(() => LANDING_PAGES_DATA.products.items)
    };

    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [
        { provide: LandingFacade, useValue: mockLandingFacade }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have products from facade', () => {
    expect(component.products().length).toBe(LANDING_PAGES_DATA.products.items.length);
  });

  it('should call WhatsappService.getLink when calling whatsappLink', () => {
    const whatsappService = TestBed.inject(WhatsappService);
    const spy = vi.spyOn(whatsappService, 'getLink');
    const productName = 'Bagre';

    component.whatsappLink(productName);

    expect(spy).toHaveBeenCalledWith(productName);
  });
});

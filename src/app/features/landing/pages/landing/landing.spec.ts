import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Landing } from './landing';
import { LandingFacade } from '../../data-access/landing.facade';
import { SeoService } from '../../../../core/services/seo.service';
import {
  createLandingFacadeMock,
  stubIntersectionObserver,
} from '../../testing/landing-facade.mock';
import { vi } from 'vitest';

describe('Landing', () => {
  let fixture: ComponentFixture<Landing>;
  let element: HTMLElement;
  const updateSeo = vi.fn();
  const setFaqSchema = vi.fn();

  beforeEach(async () => {
    stubIntersectionObserver();
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [
        { provide: LandingFacade, useValue: createLandingFacadeMock() },
        {
          provide: SeoService,
          useValue: { updateSeo, setProductsSchema: vi.fn(), setFaqSchema },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should update the SEO of the page', () => {
    expect(updateSeo).toHaveBeenCalled();
  });

  it('should put the hero and the city ribbon in the first screen', () => {
    const first = element.firstElementChild;
    expect(first?.querySelector('app-hero')).toBeTruthy();
    expect(first?.querySelector('app-trust-bar')).toBeTruthy();
  });

  it('should keep every anchor used by the navigation', () => {
    for (const id of ['productos', 'para-que', 'como-pedir', 'envios', 'ubicacion']) {
      expect(element.querySelector(`#${id}`), id).toBeTruthy();
    }
  });

  it('should render the sections in the order of the design', () => {
    const order = [
      'app-products',
      'app-uses',
      'app-how-to-order',
      'app-shipping',
      'app-testimonials',
      'app-social',
      'app-map',
      'app-cta-final',
      'app-brand-band',
    ];
    const rendered = Array.from(element.children)
      .map((child) => child.tagName.toLowerCase())
      .filter((tag) => order.includes(tag));
    expect(rendered).toEqual(order);
  });

  it('should not render the sections of the previous design', () => {
    expect(element.querySelector('app-about')).toBeNull();
    expect(element.querySelector('app-services')).toBeNull();
    expect(element.querySelector('app-faq')).toBeNull();
  });

  it('should keep publishing the FAQ as JSON-LD', () => {
    expect(setFaqSchema).toHaveBeenCalledWith(createLandingFacadeMock().faq().items);
  });
});

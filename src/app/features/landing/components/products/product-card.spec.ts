import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;
  let element: HTMLElement;
  const bocachico = LANDING_PAGES_DATA.products.items[0];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductCard] }).compileComponents();
    fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', bocachico);
    fixture.componentRef.setInput('originLabel', 'Río Magdalena');
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  const radios = () =>
    Array.from(element.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
  const footerPrice = () => element.querySelector('div:last-child > p')?.textContent?.trim();
  const orderHref = () =>
    element.querySelector('app-whatsapp-button a')?.getAttribute('href') ?? '';

  it('should render the name, origin and one chip per size', () => {
    expect(element.querySelector('h3')?.textContent).toContain('Bocachico');
    expect(element.textContent).toContain('Río Magdalena');
    expect(radios().length).toBe(3);
  });

  it('should select the Grande size by default', () => {
    expect(radios()[2].checked).toBe(true);
    expect(footerPrice()).toBe('Grande · $16.000/kg');
    expect(orderHref()).toContain(encodeURIComponent('Bocachico talla Grande'));
  });

  it('should update the price and the WhatsApp message when another size is chosen', () => {
    const small = radios()[0];
    small.checked = true;
    small.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(footerPrice()).toBe('Pequeño · $12.000/kg');
    expect(orderHref()).toContain(encodeURIComponent('Bocachico talla Pequeño'));
  });

  it('should share one radio group per product', () => {
    const names = new Set(radios().map((radio) => radio.name));
    expect([...names]).toEqual(['talla-bocachico']);
  });
});

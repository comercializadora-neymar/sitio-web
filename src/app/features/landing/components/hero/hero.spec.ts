import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero } from './hero';
import { LandingFacade } from '../../data-access/landing.facade';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let facade: LandingFacade;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Hero] }).compileComponents();
    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    facade = TestBed.inject(LandingFacade);
    await fixture.whenStable();
  });

  const el = () => fixture.nativeElement as HTMLElement;

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the current H1 for SEO, visually hidden', () => {
    const h1 = el().querySelector('h1');
    expect(h1?.textContent).toContain('Del río a tu mesa');
    expect(h1?.classList).toContain('sr-only');
  });

  it('should show the first product with its lowest price', () => {
    expect(el().textContent).toContain('Bocachico · desde $12.000/kg');
    expect(el().textContent).toContain('Pescado de río · Magangué, Bolívar');
  });

  it('should hide the giant word from screen readers', () => {
    const word = el().querySelector('p[aria-hidden="true"]');
    expect(word?.textContent?.replace(/\s/g, '')).toBe('BOCACHICO');
  });

  it('should render one swatch per product with pressed state', () => {
    const swatches = el().querySelectorAll('button[data-swatch]');
    expect(swatches).toHaveLength(facade.heroProducts().length);
    expect(swatches[0].getAttribute('aria-pressed')).toBe('true');
    expect(swatches[1].getAttribute('aria-pressed')).toBe('false');
  });

  it('should switch product, stop autoplay and use the cultivo copy when a swatch is clicked', async () => {
    const swatch = el().querySelector('button[data-swatch="2"]') as HTMLButtonElement;
    swatch.click();
    await fixture.whenStable();

    expect(facade.heroProduct()?.name).toBe('Mojarra roja');
    expect(component.autoplay()).toBe(false);
    expect(el().textContent).toContain('Pescado de cultivo · Magangué, Bolívar');
    expect(swatch.getAttribute('aria-pressed')).toBe('true');
  });

  it('should keep at most two background layers while switching', async () => {
    (el().querySelector('button[data-swatch="1"]') as HTMLButtonElement).click();
    (el().querySelector('button[data-swatch="2"]') as HTMLButtonElement).click();
    (el().querySelector('button[data-swatch="3"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(component.backgrounds()).toHaveLength(2);
    expect(component.fishes().filter((f) => !f.leaving)).toHaveLength(1);
  });

  it('should toggle autoplay with the pause button', async () => {
    const button = el().querySelector('button[aria-label^="Pausar"]') as HTMLButtonElement;
    button.click();
    await fixture.whenStable();
    expect(component.autoplay()).toBe(false);
    expect(button.getAttribute('aria-label')).toContain('Reanudar');
  });

  it('should link the WhatsApp button to the selected product', () => {
    const link = el().querySelector('app-whatsapp-button a') as HTMLAnchorElement;
    expect(link.href).toContain('Bocachico');
  });
});

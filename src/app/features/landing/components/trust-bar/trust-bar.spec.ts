import { ComponentFixture, TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { TrustBarComponent } from './trust-bar';
import { LandingFacade } from '../../data-access/landing.facade';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';

describe('TrustBarComponent (cinta de ciudades)', () => {
  let fixture: ComponentFixture<TrustBarComponent>;
  let element: HTMLElement;
  const cities = LANDING_PAGES_DATA.trustBar.cities;

  beforeEach(async () => {
    const items = LANDING_PAGES_DATA.products.items;
    await TestBed.configureTestingModule({
      imports: [TrustBarComponent],
      providers: [
        {
          provide: LandingFacade,
          useValue: {
            trustBar: signal(LANDING_PAGES_DATA.trustBar),
            heroProducts: computed(() => items.filter((p) => p.cutout && p.theme)),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TrustBarComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should repeat the cities twice for a seamless loop', () => {
    const lists = element.querySelectorAll('ul');
    expect(lists.length).toBe(2);
    expect(lists[0].textContent).toContain('Magangué');
    expect(lists[1].textContent).toContain('Todo el país');
  });

  it('should put a fish cutout after every city', () => {
    expect(element.querySelectorAll('ul:first-of-type img').length).toBe(cities.length);
  });

  it('should hide the moving copy from screen readers and list the cities once', () => {
    expect(element.querySelector('.ribbon-track')?.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelector('.sr-only')?.textContent).toContain(cities.join(', '));
  });

  it('should pause and resume with its button', () => {
    const button = element.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(element.querySelector('.ribbon-track')?.classList).toContain('ribbon-paused');
    expect(button.getAttribute('aria-pressed')).toBe('true');

    button.click();
    fixture.detectChanges();
    expect(element.querySelector('.ribbon-track')?.classList).not.toContain('ribbon-paused');
  });
});

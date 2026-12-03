import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Uses } from './uses';
import { LandingFacade } from '../../data-access/landing.facade';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import { createLandingFacadeMock } from '../../testing/landing-facade.mock';

describe('Uses (Para qué)', () => {
  let fixture: ComponentFixture<Uses>;
  let element: HTMLElement;
  const items = LANDING_PAGES_DATA.uses.items;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uses],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    fixture = TestBed.createComponent(Uses);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  const tabs = () => Array.from(element.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panelTitle = () => element.querySelector('[role="tabpanel"] h3')?.textContent?.trim();

  it('should render one tab per use with the first one selected', () => {
    expect(tabs().length).toBe(items.length);
    expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs()[0].tabIndex).toBe(0);
    expect(tabs()[1].tabIndex).toBe(-1);
    expect(panelTitle()).toBe('Restaurante');
  });

  it('should change the card when a tab is clicked', () => {
    tabs()[2].click();
    fixture.detectChanges();
    expect(panelTitle()).toBe(items[2].label);
    expect(element.querySelector('[role="tabpanel"]')?.getAttribute('aria-labelledby')).toBe(
      `uso-${items[2].id}`,
    );
  });

  it('should move with the arrow keys and wrap around', () => {
    const tab = tabs()[0];
    tab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    fixture.detectChanges();
    expect(panelTitle()).toBe(items[items.length - 1].label);

    tab.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
    fixture.detectChanges();
    expect(panelTitle()).toBe(items[0].label);
  });

  it('should put the use in the WhatsApp message', () => {
    const href = element.querySelector('[role="tabpanel"] a')?.getAttribute('href') ?? '';
    expect(href).toContain(encodeURIComponent(items[0].whatsappTopic));
  });
});

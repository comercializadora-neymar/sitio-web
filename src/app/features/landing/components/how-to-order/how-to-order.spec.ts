import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToOrder } from './how-to-order';
import { LandingFacade } from '../../data-access/landing.facade';
import { createLandingFacadeMock } from '../../testing/landing-facade.mock';

describe('HowToOrder (Cómo pedir)', () => {
  let fixture: ComponentFixture<HowToOrder>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToOrder],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    fixture = TestBed.createComponent(HowToOrder);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the three steps in order as sticky cards', () => {
    const steps = Array.from(element.querySelectorAll('ol > li'));
    expect(steps.map((li) => li.querySelector('h3')?.textContent?.replace(/\s+/g, ''))).toEqual([
      '01Elige',
      '02Escríbenos',
      '03Recíbelo',
    ]);
    expect(steps.every((li) => li.classList.contains('sticky'))).toBe(true);
  });

  it('should stack each card a little lower than the previous one', () => {
    const offsets = Array.from(element.querySelectorAll<HTMLElement>('ol > li')).map((li) =>
      li.style.getPropertyValue('--i'),
    );
    expect(offsets).toEqual(['0', '1', '2']);
  });

  it('should illustrate every step with a product cutout', () => {
    expect(element.querySelectorAll('ol > li img').length).toBe(3);
  });
});

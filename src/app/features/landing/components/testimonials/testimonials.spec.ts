import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestimonialsComponent } from './testimonials';
import { LandingFacade } from '../../data-access/landing.facade';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import {
  createLandingFacadeMock,
  stubIntersectionObserver,
} from '../../testing/landing-facade.mock';

describe('TestimonialsComponent', () => {
  let fixture: ComponentFixture<TestimonialsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    stubIntersectionObserver();
    await TestBed.configureTestingModule({
      imports: [TestimonialsComponent],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    fixture = TestBed.createComponent(TestimonialsComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render every testimonial as a quote with its author', () => {
    const quotes = element.querySelectorAll('blockquote');
    expect(quotes.length).toBe(LANDING_PAGES_DATA.testimonials.items.length);
    expect(element.querySelector('figcaption')?.textContent).toContain('Restaurante Típico');
  });

  it('should give each tag its own base rotation for the swing', () => {
    const rotations = Array.from(element.querySelectorAll<HTMLElement>('li.tag-swing')).map((li) =>
      li.style.getPropertyValue('--r'),
    );
    expect(rotations).toEqual(['-6deg', '5deg', '-3deg']);
  });
});

import { TestBed } from '@angular/core/testing';
import { Shipping } from './shipping';
import { LandingFacade } from '../../data-access/landing.facade';
import {
  createLandingFacadeMock,
  stubIntersectionObserver,
} from '../../testing/landing-facade.mock';

describe('Shipping (Envíos)', () => {
  it('should list the order hours, local delivery and national shipping', async () => {
    stubIntersectionObserver();
    await TestBed.configureTestingModule({
      imports: [Shipping],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    const fixture = TestBed.createComponent(Shipping);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const values = Array.from(element.querySelectorAll('dd')).map((dd) => dd.textContent?.trim());
    expect(values).toEqual([
      'Lun a sáb · 7 a. m. a 5 p. m.',
      'Domicilio gratis',
      'Envío con cadena de frío',
    ]);
  });
});

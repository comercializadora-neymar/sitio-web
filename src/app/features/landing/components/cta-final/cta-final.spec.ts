import { TestBed } from '@angular/core/testing';
import { CtaFinalComponent } from './cta-final';
import { LandingFacade } from '../../data-access/landing.facade';
import { createLandingFacadeMock } from '../../testing/landing-facade.mock';

describe('CtaFinalComponent (Cierre)', () => {
  it('should ask what to order and link to WhatsApp', async () => {
    await TestBed.configureTestingModule({
      imports: [CtaFinalComponent],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    const fixture = TestBed.createComponent(CtaFinalComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent).toContain('¿Qué vas a pedir hoy?');
    expect(element.querySelector('a')?.getAttribute('href')).toContain('https://wa.me/');
    expect(element.querySelector('.cta-fish img')).toBeTruthy();
  });
});

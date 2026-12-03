import { TestBed } from '@angular/core/testing';
import { Social } from './social';
import { LandingFacade } from '../../data-access/landing.facade';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';
import { createLandingFacadeMock } from '../../testing/landing-facade.mock';

describe('Social (Síguenos)', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Social],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();
    const fixture = TestBed.createComponent(Social);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should link both accounts in a new tab', () => {
    for (const url of [APP_SHARED_INFO.social.instagram, APP_SHARED_INFO.social.facebook]) {
      const link = element.querySelector(`a[href="${url}"]`);
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.getAttribute('rel')).toContain('noopener');
    }
  });

  it('should show six photos with alt text, each linking to its network', () => {
    const photos = Array.from(element.querySelectorAll<HTMLImageElement>('ul.grid img'));
    expect(photos.length).toBe(6);
    expect(photos.every((img) => img.alt.length > 0)).toBe(true);
    const hrefs = Array.from(element.querySelectorAll('ul.grid a')).map((a) =>
      a.getAttribute('href'),
    );
    expect(hrefs[0]).toBe(APP_SHARED_INFO.social.instagram);
    expect(hrefs[1]).toBe(APP_SHARED_INFO.social.facebook);
  });
});

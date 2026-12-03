import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapComponent } from './map';
import { LandingFacade } from '../../data-access/landing.facade';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';
import { createLandingFacadeMock } from '../../testing/landing-facade.mock';

describe('MapComponent (Visítanos)', () => {
  let fixture: ComponentFixture<MapComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapComponent],
      providers: [{ provide: LandingFacade, useValue: createLandingFacadeMock() }],
    }).compileComponents();

    fixture = TestBed.createComponent(MapComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should keep the #ubicacion anchor used by the navigation', () => {
    expect(element.querySelector('section#ubicacion')).toBeTruthy();
  });

  it('should render the title, address and both schedules', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Visítanos');
    expect(element.querySelector('address')?.textContent).toContain('Cra. 3 #20-29');
    expect(element.querySelectorAll('dt').length).toBe(LANDING_PAGES_DATA.map.schedule.length);
  });

  it('should link the phone with tel:', () => {
    const tel = element.querySelector('a[href^="tel:"]');
    expect(tel?.getAttribute('href')).toBe(`tel:${APP_SHARED_INFO.contact.phonePrimary}`);
  });

  it('should open the directions in a new tab with noopener', () => {
    const cta = Array.from(element.querySelectorAll('a')).find((a) =>
      a.textContent?.includes(LANDING_PAGES_DATA.map.directionsText),
    );
    expect(cta?.getAttribute('href')).toBe(LANDING_PAGES_DATA.map.directionsUrl);
    expect(cta?.getAttribute('target')).toBe('_blank');
    expect(cta?.getAttribute('rel')).toContain('noopener');
  });

  it('should embed Google Maps with an accessible title', () => {
    const iframe = element.querySelector('iframe');
    expect(iframe?.getAttribute('title')).toBe(LANDING_PAGES_DATA.map.mapTitle);
    expect(fixture.componentInstance.mapData().embedUrl).toContain('google.com/maps');
    expect(fixture.componentInstance.mapData().embedUrl).not.toContain('key=');
  });
});

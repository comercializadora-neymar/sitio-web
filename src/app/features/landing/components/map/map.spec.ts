import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapComponent } from './map';
import { LandingFacade } from '../../data-access/landing.facade';
import { Component, Directive, Input, input, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { LANDING_PAGES_DATA } from '../../data-access/landing.data';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';

@Component({
  selector: 'app-svg-icon',
  standalone: true,
  template: ''
})
class MockSvgIconComponent {
  icon = input<string>('');
  size = input<string>('');
  color = input<string>('');
}

@Directive({
  selector: '[appFadeInUp]',
  standalone: true
})
class MockFadeInUpDirective {
  @Input() delay = 0;
}

describe('MapComponent', () => {
  let component: MapComponent;
  let fixture: ComponentFixture<MapComponent>;

  beforeAll(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).IntersectionObserver = class {
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      observe() { }
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      unobserve() { }
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      disconnect() { }
    };
  });

  beforeEach(async () => {
    const mockLandingFacade = {
      map: signal(LANDING_PAGES_DATA.map)
    };

    await TestBed.configureTestingModule({
      imports: [MapComponent],
      providers: [
        { provide: LandingFacade, useValue: mockLandingFacade }
      ]
    })
      .overrideComponent(MapComponent, {
        remove: { imports: [SvgIconComponent, FadeInUpDirective] },
        add: { imports: [MockSvgIconComponent, MockFadeInUpDirective] }
      })
      .compileComponents();

    fixture = TestBed.createComponent(MapComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render iframe with google maps', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const iframe = compiled.querySelector('iframe');
    expect(iframe).toBeTruthy();
  });

  it('should have safe map URL', () => {
    expect(component.safeMapUrl).toBeTruthy();
  });

  it('should use data from landing.data', () => {
    expect(component.mapData()).toBeTruthy();
    expect(component.mapData().embedUrl).toContain('google.com/maps');
  });

  it('should render the section heading from mapData', () => {
    fixture.detectChanges();
    const heading = fixture.debugElement.query(By.css('h2')).nativeElement;
    expect(heading.textContent).toContain(LANDING_PAGES_DATA.map.title);
  });

  it('should render clickable tel: links for both phones', () => {
    fixture.detectChanges();
    const telLinks = fixture.debugElement.queryAll(By.css('a[href^="tel:"]'));
    expect(telLinks.length).toBeGreaterThanOrEqual(2);
  });

  it('should render directions CTA with rel containing noopener', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const anchors = Array.from(compiled.querySelectorAll('a[target="_blank"]')) as HTMLAnchorElement[];
    const cta = anchors.find(a => a.getAttribute('href') === LANDING_PAGES_DATA.map.directionsUrl);
    expect(cta).toBeTruthy();
    expect(cta!.getAttribute('rel')).toContain('noopener');
  });
});

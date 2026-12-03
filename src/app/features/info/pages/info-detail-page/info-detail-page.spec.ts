import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InfoDetailPage } from './info-detail-page';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { InfoFacade } from '../../data-access/info.facade';
import { SeoService } from '../../../../core/services/seo.service';
import { ViewportScroller } from '@angular/common';
import { of } from 'rxjs';
import { signal, Component, input } from '@angular/core';
import { By } from '@angular/platform-browser';
import { INFO_PAGES_DATA } from '../../data-access/info.data';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

// Mock components
@Component({
  selector: 'app-svg-icon',
  standalone: true,
  template: '',
})
class MockSvgIconComponent {
  icon = input<string>('');
  size = input<string>('');
  viewBox = input<string>('');
}

describe('InfoDetailPage', () => {
  let component: InfoDetailPage;
  let fixture: ComponentFixture<InfoDetailPage>;
  let mockInfoFacade: { getInfoBySlug: (slug: string) => unknown; infoPages: unknown };
  let mockSeoService: { updateSeo: ReturnType<typeof vi.fn> };
  let mockViewportScroller: { scrollToPosition: ReturnType<typeof vi.fn> };

  const testPage = INFO_PAGES_DATA[0];

  beforeEach(async () => {
    mockInfoFacade = {
      getInfoBySlug: (slug: string) => (testPage.slug === slug ? testPage : undefined),
      infoPages: signal(INFO_PAGES_DATA).asReadonly(),
    };

    mockSeoService = {
      updateSeo: vi.fn(),
    };

    mockViewportScroller = {
      scrollToPosition: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [InfoDetailPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(new Map([['slug', testPage.slug]])),
          },
        },
        { provide: InfoFacade, useValue: mockInfoFacade },
        { provide: SeoService, useValue: mockSeoService },
        { provide: ViewportScroller, useValue: mockViewportScroller },
      ],
    })
      .overrideComponent(InfoDetailPage, {
        remove: { imports: [SvgIconComponent] },
        add: { imports: [MockSvgIconComponent] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(InfoDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the breadcrumb with the current page', () => {
    const current = fixture.debugElement.query(
      By.css('[aria-label="Migas de pan"] [aria-current="page"]'),
    );
    expect(current.nativeElement.textContent).toContain(testPage.title);
  });

  it('should paint the header with the page colors', () => {
    const header = fixture.debugElement.query(By.css('header')).nativeElement as HTMLElement;
    expect(header.classList).toContain(testPage.theme!.background);
    expect(header.classList).toContain(testPage.theme!.text);
  });

  it('should render page title and subtitle', () => {
    const title = fixture.debugElement.query(By.css('h1')).nativeElement;
    const subtitle = fixture.debugElement.query(By.css('header > div > p')).nativeElement;

    expect(title.textContent).toContain(testPage.title);
    expect(subtitle.textContent).toContain(testPage.subtitle);
  });

  it('should render page content', () => {
    const content = fixture.debugElement.query(By.css('article')).nativeElement as HTMLElement;
    expect(content.querySelector('h2')?.textContent).toContain('1. Tratamiento de datos');
  });

  it('should link every information page and mark the current one', () => {
    const links = fixture.debugElement.queryAll(By.css('[aria-label="Más información"] a'));
    expect(links.length).toBe(INFO_PAGES_DATA.length);
    const current = links.filter((l) => l.nativeElement.getAttribute('aria-current') === 'page');
    expect(current.length).toBe(1);
    expect(current[0].nativeElement.textContent).toContain(testPage.title);
  });

  it('should show the "¿Tienes dudas?" card with WhatsApp', () => {
    const card = fixture.debugElement.query(By.css('app-info-help-card'))
      .nativeElement as HTMLElement;
    expect(card.textContent).toContain('¿Tienes dudas?');
    expect(card.querySelector('a')?.getAttribute('href')).toContain('https://wa.me/');
  });

  it('should update the SEO of the page', () => {
    expect(mockSeoService.updateSeo).toHaveBeenCalledWith(testPage.seo);
  });

  it('should scroll to top when page changes', () => {
    expect(mockViewportScroller.scrollToPosition).toHaveBeenCalledWith([0, 0]);
  });
});

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InfoFacade } from '../../data-access/info.facade';
import { ViewportScroller, CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { SeoService } from '../../../../core/services/seo.service';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

@Component({
  selector: 'app-info-detail-page',
  standalone: true,
  imports: [RouterLink, SvgIconComponent, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full bg-crema min-h-screen pt-28 pb-12 sm:pt-32 sm:pb-16 px-6 sm:px-8 lg:px-12">
      <div class="max-w-4xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="flex flex-wrap items-center gap-2 text-sm text-marron-claro mb-10" aria-label="Breadcrumb">
          <a
            routerLink="/"
            class="flex items-center gap-1 hover:text-naranja transition-colors"
            aria-label="Inicio"
          >
            <app-svg-icon icon="home" size="20px" />
            <span>Inicio</span>
          </a>
          <span class="text-marron-suave">/</span>
          <span class="cursor-default">Información</span>
          <span class="text-marron-suave">/</span>
          @if (infoPage()) {
            <span class="font-semibold text-naranja">{{ infoPage()?.title }}</span>
          }
        </nav>

        @if (infoPage()) {
          <article class="bg-white rounded-lg border border-beige overflow-hidden">
            <!-- Header -->
            <header class="bg-marino py-8 px-6 sm:px-8 text-crema">
              <h1 class="text-3xl sm:text-4xl font-serif font-bold mb-2">
                {{ infoPage()?.title }}
              </h1>
              <p class="text-crema/80 text-base">
                {{ infoPage()?.subtitle }}
              </p>
            </header>

            <!-- Content -->
            <div class="p-6 sm:p-10 max-w-none" [innerHTML]="infoPage()?.content" style="
              color: #4A3F2F;
              line-height: 1.8;
            "></div>

            <style>
              :host ::ng-deep {
                h2 {
                  font-size: 1.875rem;
                  font-family: 'Playfair Display', Georgia, serif;
                  font-weight: bold;
                  color: #1E3A7B;
                  margin-top: 2rem;
                  margin-bottom: 1rem;
                }
                h3 {
                  font-size: 1.25rem;
                  font-family: 'Playfair Display', Georgia, serif;
                  font-weight: bold;
                  color: #1E3A7B;
                  margin-top: 1.5rem;
                  margin-bottom: 0.75rem;
                }
                p {
                  color: #6B5F4A;
                  margin-bottom: 1rem;
                }
                ul, ol {
                  color: #6B5F4A;
                  margin-bottom: 1rem;
                  padding-left: 1.5rem;
                }
                li {
                  margin-bottom: 0.5rem;
                }
                strong {
                  font-weight: 600;
                  color: #1E3A7B;
                }
                code {
                  background-color: #EFE8D9;
                  padding: 0.25rem 0.5rem;
                  border-radius: 0.25rem;
                  font-size: 0.875rem;
                }
                pre {
                  background-color: #EFE8D9;
                  padding: 1rem;
                  border-radius: 0.5rem;
                  overflow-x: auto;
                }
              }
            </style>
          </article>
        } @else {
          <div class="bg-white rounded-lg border border-beige p-12 text-center">
            <p class="text-marron-claro">Cargando Información...</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class InfoDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private infoFacade = inject(InfoFacade);
  private viewportScroller = inject(ViewportScroller);
  private seoService = inject(SeoService);

  private params = toSignal(this.route.paramMap);
  public infoPage = computed(() => {
    const slug = this.params()?.get('slug');
    if (!slug) return undefined;

    this.viewportScroller.scrollToPosition([0, 0]);
    return this.infoFacade.getInfoBySlug(slug);
  });

  constructor() {
    effect(() => {
      if (this.params() && !this.infoPage()) {
        this.router.navigate(['/']);
      }
    });

    effect(() => {
      const page = this.infoPage();
      if (page) {
        this.seoService.updateSeo(page.seo);
      }
    });
  }
}

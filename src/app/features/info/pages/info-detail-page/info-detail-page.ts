import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { InfoFacade } from '../../data-access/info.facade';
import { SeoService } from '../../../../core/services/seo.service';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { InfoHelpCard } from '../../ui/info-help-card';

/**
 * Estilos del contenido (HTML de `info.data.ts`) con variantes de Tailwind: primer párrafo
 * grande, secciones separadas por una línea, viñetas cuadradas azules y tabla de datos.
 */
const PROSE = [
  'text-[0.9375rem] leading-[1.6] text-v-tinta/85 lg:text-[1.0625rem] lg:leading-[1.65]',
  '[&>p:first-child]:text-lg [&>p:first-child]:leading-normal [&>p:first-child]:font-medium [&>p:first-child]:text-v-tinta lg:[&>p:first-child]:text-[1.375rem]',
  '[&_h2]:mt-7 [&_h2]:mb-2.5 [&_h2]:border-t [&_h2]:border-v-tinta/15 [&_h2]:pt-5 [&_h2]:text-[1.375rem] [&_h2]:leading-tight [&_h2]:font-black [&_h2]:tracking-[-0.02em] [&_h2]:text-v-tinta',
  'lg:[&_h2]:mt-11 lg:[&_h2]:mb-3.5 lg:[&_h2]:pt-7 lg:[&_h2]:text-[1.875rem] lg:[&_h2]:tracking-[-0.035em]',
  '[&_p]:mb-3 [&_strong]:font-bold [&_strong]:text-v-tinta',
  '[&_ul]:mt-3 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2.5 [&_li]:relative [&_li]:pl-6',
  "[&_li]:before:absolute [&_li]:before:top-[0.5em] [&_li]:before:left-0 [&_li]:before:size-2.5 [&_li]:before:rounded-[2px] [&_li]:before:bg-v-azul [&_li]:before:content-['']",
  '[&_code]:mt-2 [&_code]:block [&_code]:rounded-[10px] [&_code]:bg-white [&_code]:p-4 [&_code]:font-mono [&_code]:text-sm [&_code]:text-v-tinta',
  '[&_dl]:mt-3 [&_dl]:overflow-hidden [&_dl]:rounded-[10px] [&_dl]:bg-white [&_dl_div]:grid [&_dl_div]:gap-1 [&_dl_div]:border-b [&_dl_div]:border-v-tinta/10 [&_dl_div]:px-4 [&_dl_div]:py-3 [&_dl_div:last-child]:border-b-0',
  'sm:[&_dl_div]:grid-cols-[11rem_1fr] sm:[&_dl_div]:gap-4 [&_dt]:font-bold [&_dt]:text-v-tinta',
].join(' ');

@Component({
  selector: 'app-info-detail-page',
  imports: [RouterLink, SvgIconComponent, InfoHelpCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (infoPage(); as page) {
      <header
        class="px-5 pt-30 pb-10 font-archivo sm:px-10 lg:px-18 lg:pt-38.5 lg:pb-18"
        [class]="(page.theme?.background ?? 'bg-v-azul') + ' ' + (page.theme?.text ?? 'text-white')"
      >
        <div class="mx-auto flex max-w-324 flex-col gap-3.5 lg:gap-5">
          <nav aria-label="Migas de pan">
            <ol
              class="flex flex-wrap items-center gap-2 text-xs font-semibold opacity-85 lg:text-sm lg:font-medium"
            >
              <li><a routerLink="/" class="hover:underline">Inicio</a></li>
              <li aria-hidden="true">/</li>
              <li>Información</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" class="font-bold">{{ page.title }}</li>
            </ol>
          </nav>
          <h1
            class="max-w-250 text-5xl leading-[0.95] font-black tracking-[-0.04em] text-balance lg:text-[6.5rem]"
          >
            {{ page.title }}
          </h1>
          <p class="max-w-160 text-base leading-[1.4] lg:text-[1.3125rem]">{{ page.subtitle }}</p>
        </div>
      </header>

      <nav class="bg-v-crema px-5 pt-4 font-archivo lg:hidden" aria-label="Más información">
        <ul class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
          @for (item of pages(); track item.slug) {
            <li class="shrink-0">
              <a
                [routerLink]="['/info', item.slug]"
                [attr.aria-current]="item.slug === page.slug ? 'page' : null"
                class="block rounded-full bg-white px-3.5 py-2 text-[0.8125rem] font-bold whitespace-nowrap text-v-tinta aria-[current=page]:bg-v-tinta aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
              >
                {{ item.title }}
              </a>
            </li>
          }
        </ul>
      </nav>

      <div
        class="bg-v-crema px-5 pt-3 pb-12 font-archivo text-v-tinta sm:px-10 lg:px-18 lg:pt-20 lg:pb-30"
      >
        <div class="mx-auto flex max-w-324 flex-col gap-7 lg:flex-row lg:items-start lg:gap-18">
          <article class="min-w-0 flex-1" [class]="prose" [innerHTML]="page.content"></article>

          <div class="flex flex-col gap-5 lg:sticky lg:top-28 lg:w-95 lg:shrink-0">
            <nav class="hidden rounded-2xl bg-white p-5 lg:block" aria-labelledby="info-mas-titulo">
              <h2
                id="info-mas-titulo"
                class="mb-1 text-xs font-extrabold tracking-[0.12em] text-v-tinta/65 uppercase"
              >
                Más información
              </h2>
              <ul class="flex flex-col gap-1">
                @for (item of pages(); track item.slug) {
                  <li>
                    <a
                      [routerLink]="['/info', item.slug]"
                      [attr.aria-current]="item.slug === page.slug ? 'page' : null"
                      class="group flex items-center justify-between rounded-[10px] p-3 text-base font-medium transition-colors hover:bg-v-crema aria-[current=page]:bg-v-crema aria-[current=page]:font-extrabold focus-visible:outline-2 focus-visible:outline-v-tinta"
                    >
                      {{ item.title }}
                      <app-svg-icon
                        class="text-v-tinta/40 group-aria-[current=page]:text-v-tinta"
                        icon="arrow_forward"
                        size="18px"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                }
              </ul>
            </nav>
            <app-info-help-card />
          </div>
        </div>
      </div>
    } @else {
      <div class="bg-v-crema px-5 pt-36 pb-30 text-center font-archivo text-v-tinta/75">
        <p>Cargando información…</p>
      </div>
    }
  `,
})
export class InfoDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private infoFacade = inject(InfoFacade);
  private viewportScroller = inject(ViewportScroller);
  private seoService = inject(SeoService);

  protected readonly prose = PROSE;
  protected readonly pages = this.infoFacade.infoPages;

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

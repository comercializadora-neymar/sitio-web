import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { LandingFacade } from '../../data-access/landing.facade';
import { SeoService } from '../../../../core/services/seo.service';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { ProductCard } from './product-card';
import { BulkCard } from './bulk-card';

/**
 * Catálogo del rediseño: título, aviso de temporada y 6 tarjetas (5 productos + surtido por
 * mayor) en una grilla cuyas tarjetas usan `subgrid`, así nombre, tallas y botón quedan a la
 * misma altura en toda la fila. Publica el JSON-LD de productos (`price` = talla Grande).
 */
@Component({
  selector: 'app-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective, SvgIconComponent, ProductCard, BulkCard],
  template: `
    @let data = productsData();
    <section
      class="bg-v-crema px-5 pt-16 pb-13 font-archivo text-v-tinta sm:px-10 sm:pt-22 sm:pb-19 lg:px-18 lg:pt-30 lg:pb-23"
      aria-labelledby="catalogo-titulo"
    >
      <div class="mx-auto flex max-w-324 flex-col gap-6 sm:gap-8 lg:gap-12">
        <header class="flex flex-col gap-3">
          <h2
            id="catalogo-titulo"
            appFadeInUp
            class="text-[2.5rem] leading-none font-black tracking-[-0.035em] text-balance sm:text-[3.5rem] lg:text-7xl"
          >
            {{ data.title }}
          </h2>
          <p
            appFadeInUp
            [delay]="80"
            class="max-w-130 text-[0.9375rem] leading-[1.45] text-v-tinta/75 lg:text-[1.0625rem]"
          >
            {{ data.description }}
          </p>
        </header>

        <aside
          class="flex items-center gap-3.5 rounded-[14px] bg-v-amarillo px-4 py-3.5 sm:px-5.5 sm:py-4"
          aria-labelledby="catalogo-aviso"
        >
          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-full bg-v-tinta text-v-amarillo sm:size-11"
            aria-hidden="true"
          >
            <app-svg-icon [icon]="data.seasonNotice.icon" size="22px" />
          </span>
          <div class="flex flex-col gap-0.5">
            <p id="catalogo-aviso" class="text-base font-extrabold sm:text-lg">
              {{ data.seasonNotice.title }}
            </p>
            <p class="text-sm leading-[1.4] text-v-tinta/80 sm:text-[0.9375rem]">
              {{ data.seasonNotice.text }}
            </p>
          </div>
        </aside>

        <div class="grid gap-x-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
          @for (product of products(); track product.name; let i = $index) {
            <app-product-card
              appFadeInUp
              [delay]="(i % 3) * 100"
              [product]="product"
              [originLabel]="product.origin ? data.originLabels[product.origin] : ''"
            />
          }
          <app-bulk-card appFadeInUp [delay]="200" [offer]="data.bulk" [products]="products()" />
        </div>
      </div>
    </section>
  `,
})
export class Products {
  private readonly landingFacade = inject(LandingFacade);
  private readonly seoService = inject(SeoService);

  readonly productsData = this.landingFacade.products;
  readonly products = this.landingFacade.productItems;

  constructor() {
    effect(() => {
      const items = this.products();
      if (items.length > 0) {
        this.seoService.setProductsSchema(items);
      }
    });
  }
}

import { ChangeDetectionStrategy, Component, inject, effect } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { FallbackImageDirective } from '../../../../shared/directives/fallback-image.directive';
import { LandingFacade } from '../../data-access/landing.facade';
import { SeoService } from '../../../../core/services/seo.service';
// New design 3-column grid for products

@Component({
  selector: 'app-products',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgOptimizedImage, FadeInUpDirective, FallbackImageDirective],
  template: `

    <section class="bg-crema py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-12">
          <p appFadeInUp [delay]="100" class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3">
            {{ productsData().badge }}
          </p>
          <h2 appFadeInUp [delay]="150" class="text-3xl sm:text-4xl font-serif font-bold text-marino">
            {{ productsData().title }}
          </h2>
        </div>

        <!-- Grid de productos -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          @for (product of products(); track product.name; let i = $index) {
            <div
              appFadeInUp
              [delay]="i * 100"
              class="bg-crema rounded-lg overflow-hidden border border-beige hover:shadow-lg transition-shadow duration-300"
            >
              <!-- Imagen -->
              <div class="aspect-4/3 bg-marino flex items-center justify-center overflow-hidden">
                <img
                  [ngSrc]="product.image || productsData().defaultImage"
                  [appFallbackImage]="productsData().defaultImage"
                  [alt]="product.imageAlt || product.name"
                  width="300"
                  height="200"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Contenido -->
              <div class="p-6">
                <h3 class="text-xl font-serif font-bold text-marino mb-2">
                  {{ product.name }}
                </h3>
                <p class="text-marron-claro text-sm mb-4">
                  {{ product.description }}
                </p>

                <!-- Precio y Stock -->
                <div class="flex flex-wrap items-center gap-2 justify-between mb-6">
                  <div class="text-xl sm:text-2xl font-sans font-bold text-marino">
                    <span>$ {{ product.price }}</span><span class="text-sm text-marron-suave whitespace-nowrap">/kg</span>
                  </div>
                  <span class="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded whitespace-nowrap">
                    {{ product.availability }}
                  </span>
                </div>

                <!-- CTA -->
                <a
                  [href]="whatsappLink(product.name)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block w-full text-center bg-whatsapp hover:opacity-90 text-white font-sans font-semibold py-3 rounded transition-opacity duration-300"
                >
                  Pedir por WhatsApp
                </a>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Products {
  private readonly whatsappService = inject(WhatsappService);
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

  whatsappLink(productName: string): string {
    return this.whatsappService.getLink(productName);
  }
}

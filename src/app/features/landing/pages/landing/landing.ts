import { ChangeDetectionStrategy, Component, inject, effect } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { TrustBarComponent } from '../../components/trust-bar/trust-bar';
import { Products } from '../../components/products/products';
import { Uses } from '../../components/uses/uses';
import { HowToOrder } from '../../components/how-to-order/how-to-order';
import { Shipping } from '../../components/shipping/shipping';
import { TestimonialsComponent } from '../../components/testimonials/testimonials';
import { Social } from '../../components/social/social';
import { MapComponent } from '../../components/map/map';
import { CtaFinalComponent } from '../../components/cta-final/cta-final';
import { BrandBand } from '../../components/brand-band/brand-band';
import { SeoService } from '../../../../core/services/seo.service';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
    TrustBarComponent,
    Products,
    Uses,
    HowToOrder,
    Shipping,
    TestimonialsComponent,
    Social,
    MapComponent,
    CtaFinalComponent,
    BrandBand,
  ],
  template: `
    <!-- Hero + cinta de ciudades comparten el primer pantallazo -->
    <div class="flex h-svh min-h-[42rem] flex-col">
      <app-hero class="block min-h-0 flex-1"></app-hero>
      <app-trust-bar class="block shrink-0"></app-trust-bar>
    </div>
    <app-products id="productos" class="block"></app-products>
    <app-uses id="para-que"></app-uses>
    <app-how-to-order id="como-pedir"></app-how-to-order>
    <app-shipping id="envios"></app-shipping>
    <app-testimonials></app-testimonials>
    <app-social></app-social>
    <app-map></app-map>
    <app-cta-final></app-cta-final>
    <app-brand-band></app-brand-band>
  `,
})
export class Landing {
  private seoService = inject(SeoService);
  private landingFacade = inject(LandingFacade);
  private readonly seoConfig = this.landingFacade.seo;
  private readonly faq = this.landingFacade.faq;

  constructor() {
    effect(() => {
      this.seoService.updateSeo(this.seoConfig());
    });
    // La FAQ ya no se ve (la responde el asistente), pero se sigue publicando como JSON-LD FAQPage.
    effect(() => {
      const items = this.faq().items;
      if (items.length > 0) {
        this.seoService.setFaqSchema(items);
      }
    });
  }
}

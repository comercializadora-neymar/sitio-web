import { ChangeDetectionStrategy, Component, inject, effect } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { TrustBarComponent } from '../../components/trust-bar/trust-bar';
import { Products } from '../../components/products/products';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';
import { TestimonialsComponent } from '../../components/testimonials/testimonials';
import { CtaFinalComponent } from '../../components/cta-final/cta-final';
import { MapComponent } from '../../components/map/map';
import { Faq } from '../../components/faq/faq';
import { SeoService } from '../../../../core/services/seo.service';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-landing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, TrustBarComponent, Products, About, Services, TestimonialsComponent, CtaFinalComponent, MapComponent, Faq],
  template: `
    <app-hero></app-hero>
    <app-trust-bar></app-trust-bar>
    <app-products id="productos"></app-products>
    <app-about id="nosotros"></app-about>
    <app-services id="servicios"></app-services>
    <app-testimonials></app-testimonials>
    <app-faq id="faq"></app-faq>
    <app-map></app-map>
    <app-cta-final></app-cta-final>
  `,
})
export class Landing {
  private seoService = inject(SeoService);
  private landingFacade = inject(LandingFacade);
  private readonly seoConfig = this.landingFacade.seo;

  constructor() {
    effect(() => {
      this.seoService.updateSeo(this.seoConfig());
    });
  }
}

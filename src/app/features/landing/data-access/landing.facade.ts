import { Injectable, computed, signal } from '@angular/core';
import { LANDING_PAGES_DATA } from './landing.data';
import { Product } from '../../../core/models/product.model';
import { SeoConfig } from '../../../core/models/seo-config.model';
import { Service } from '../../../core/models/service.model';

@Injectable({
    providedIn: 'root',
})
export class LandingFacade {
    private readonly _data = signal(LANDING_PAGES_DATA);

    public readonly hero = computed(() => this._data().hero);
    public readonly trustBar = computed(() => this._data().trustBar);
    public readonly products = computed(() => this._data().products);
    public readonly about = computed(() => this._data().about);
    public readonly services = computed(() => this._data().services);
    public readonly testimonials = computed(() => this._data().testimonials);
    public readonly ctaFinal = computed(() => this._data().ctaFinal);
    public readonly pillars = computed(() => this._data().services);
    public readonly map = computed(() => this._data().map);
    public readonly faq = computed(() => this._data().faq);
    public readonly seo = computed(() => this._data().seo as SeoConfig);

    public readonly productItems = computed<Product[]>(() => this.products().items);
    public readonly serviceItems = computed<Service[]>(() => this.services().items);
}

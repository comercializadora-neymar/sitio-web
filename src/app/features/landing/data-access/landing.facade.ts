import { Injectable, computed, signal } from '@angular/core';
import { LANDING_PAGES_DATA } from './landing.data';
import { Product } from '../../../core/models/product.model';
import { SeoConfig } from '../../../core/models/seo-config.model';

@Injectable({
  providedIn: 'root',
})
export class LandingFacade {
  private readonly _data = signal(LANDING_PAGES_DATA);

  public readonly hero = computed(() => this._data().hero);
  public readonly trustBar = computed(() => this._data().trustBar);
  public readonly products = computed(() => this._data().products);
  public readonly uses = computed(() => this._data().uses);
  public readonly howToOrder = computed(() => this._data().howToOrder);
  public readonly shipping = computed(() => this._data().shipping);
  public readonly social = computed(() => this._data().social);
  public readonly testimonials = computed(() => this._data().testimonials);
  public readonly ctaFinal = computed(() => this._data().ctaFinal);
  public readonly map = computed(() => this._data().map);
  public readonly faq = computed(() => this._data().faq);
  public readonly seo = computed(() => this._data().seo as SeoConfig);

  public readonly productItems = computed<Product[]>(() => this.products().items);

  /** Productos que se pueden mostrar en el hero (tienen recorte y colores). */
  public readonly heroProducts = computed<Product[]>(() =>
    this.productItems().filter((p) => p.cutout && p.theme),
  );

  private readonly _heroIndex = signal(0);
  public readonly heroIndex = this._heroIndex.asReadonly();
  public readonly heroProduct = computed<Product | undefined>(
    () => this.heroProducts()[this._heroIndex()],
  );

  /** Selecciona el producto del hero; los índices fuera de rango dan la vuelta. */
  public selectHeroProduct(index: number): void {
    const total = this.heroProducts().length;
    if (total === 0) {
      return;
    }
    this._heroIndex.set(((index % total) + total) % total);
  }

  public nextHeroProduct(): void {
    this.selectHeroProduct(this._heroIndex() + 1);
  }
}

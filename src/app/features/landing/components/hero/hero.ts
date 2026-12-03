import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { Product } from '../../../../core/models/product.model';
import { lowestPricePerKg } from '../../../../core/utils/product-price.util';
import { CopPricePipe } from '../../../../shared/pipes/cop-price.pipe';
import { WhatsappButton } from '../../../../shared/components/whatsapp-button/whatsapp-button';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

interface HeroLayer {
  id: number;
  product: Product;
  leaving: boolean;
}

/** Ancho promedio de una letra de Archivo 900 en mayúsculas, en `em`, para que la palabra quepa en una línea. */
const LETTER_WIDTH_EM = 0.68;

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, CopPricePipe, WhatsappButton, SvgIconComponent],
  host: {
    '(mouseenter)': 'holding.set(true)',
    '(mouseleave)': 'holding.set(false)',
    '(focusin)': 'holding.set(true)',
    '(focusout)': 'holding.set(false)',
  },
  template: `
    @let current = product();
    <section
      class="relative isolate flex h-full flex-col overflow-hidden pt-28 pb-8 font-archivo md:pt-[max(7rem,13svh)] lg:pb-12"
      [class]="current?.theme?.text"
      aria-labelledby="hero-titulo"
    >
      <h1 id="hero-titulo" class="sr-only">{{ hero().title }}</h1>

      <!-- Fondo: cada cambio agrega una capa que se expande en círculo sobre la anterior -->
      @for (layer of backgrounds(); track layer.id) {
        <div
          class="absolute inset-0 -z-10"
          [class]="layer.product.theme?.background"
          [class.hero-wipe]="layer.id > 0"
          [style.--wipe-x]="wipeOrigin().x"
          [style.--wipe-y]="wipeOrigin().y"
          aria-hidden="true"
        ></div>
      }

      @if (current) {
        <!-- Palabra gigante + pescado: ocupan el espacio libre, así el alto del hero no cambia entre productos -->
        <div
          class="relative min-h-0 w-full flex-1 md:[--hero-gutter:6rem]"
          [style.font-size]="wordSize()"
        >
          @for (layer of wordLayer(); track layer.id) {
            <p
              class="absolute inset-x-0 top-0 text-center leading-none font-black tracking-[-0.04em] whitespace-nowrap uppercase select-none"
              [class]="layer.product.theme?.word"
              aria-hidden="true"
            >
              @for (letter of letters(); track $index) {
                <span class="hero-letter" [style.--i]="$index">{{ letter }}</span>
              }
            </p>
          }

          <div
            class="absolute inset-x-0 top-[max(2.5rem,0.41em)] bottom-0 z-10 mx-auto max-h-[max(25rem,44svh)] w-[calc(100%+1.25rem)] max-w-[max(56.25rem,100svh)] -translate-x-2.5 md:w-[calc(100%-3.75rem)] md:translate-x-0"
          >
            @for (layer of fishes(); track layer.id) {
              <div
                class="absolute inset-0"
                [class.hero-drop]="layer.id === 0 && !layer.leaving"
                [class.hero-fish-in]="layer.id > 0 && !layer.leaving"
                [class.hero-fish-out]="layer.leaving"
                [attr.aria-hidden]="layer.leaving"
              >
                <img
                  [ngSrc]="layer.product.cutout!.basePath"
                  [ngSrcset]="srcset(layer.product)"
                  sizes="(min-width: 1024px) 900px, (min-width: 768px) 708px, 100vw"
                  [alt]="layer.leaving ? '' : layer.product.imageAlt || layer.product.name"
                  [priority]="layer.id === 0"
                  fill
                  class="object-contain drop-shadow-[0_24px_30px_rgb(0_0_0/0.18)]"
                />
              </div>
            }
          </div>
        </div>

        <!-- Texto + selector -->
        <div
          class="hero-fade-up relative z-20 mt-auto flex flex-col gap-7 px-5 pt-5 md:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-18"
        >
          <div class="flex max-w-[27.5rem] flex-col gap-3.5 lg:max-w-[26.875rem] lg:gap-4">
            <p class="text-[0.6875rem] font-bold tracking-[0.12em] uppercase lg:text-[0.8125rem]">
              {{ copy()?.eyebrow }}
            </p>
            <p class="text-base leading-snug md:text-lg lg:text-xl">{{ copy()?.text }}</p>
            <app-whatsapp-button class="mt-1 self-start" [href]="whatsappLink()" />
          </div>

          <div class="flex flex-col gap-2.5 md:items-end md:self-end lg:gap-3">
            <div class="flex items-center gap-2">
              <p
                class="text-sm font-bold lg:text-[0.9375rem]"
                [attr.aria-live]="autoplay() ? 'off' : 'polite'"
              >
                {{ current.name }} · desde {{ fromPrice() | copPrice }}/kg
              </p>
              <button
                type="button"
                (click)="toggleAutoplay()"
                class="flex size-7 items-center justify-center rounded-full bg-current/10 transition-colors hover:bg-current/20 focus-visible:outline-2 focus-visible:outline-current"
                [attr.aria-label]="
                  autoplay()
                    ? 'Pausar el cambio automático de pescado'
                    : 'Reanudar el cambio automático de pescado'
                "
              >
                <app-svg-icon
                  [icon]="autoplay() ? 'pause' : 'play_arrow'"
                  size="16px"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div
              role="group"
              [attr.aria-label]="hero().selectorLabel"
              class="grid grid-cols-5 gap-2 md:flex md:gap-2.5"
            >
              @for (item of products(); track item.name; let i = $index) {
                <button
                  type="button"
                  [attr.data-swatch]="i"
                  (click)="select(i, $event)"
                  class="relative h-13 overflow-hidden rounded-[10px] border-[1.5px] border-v-tinta/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 motion-reduce:transition-none md:size-16"
                  [class]="item.theme?.background"
                  [class.outline-3]="i === index()"
                  [class.outline-offset-0]="i === index()"
                  [class.border-transparent]="i === index()"
                  [class.outline-white]="
                    i === index() && current.theme?.outline === 'outline-white'
                  "
                  [class.outline-v-tinta]="
                    i === index() && current.theme?.outline !== 'outline-white'
                  "
                  [attr.aria-pressed]="i === index()"
                  [attr.aria-label]="'Ver ' + item.name"
                >
                  <img
                    [ngSrc]="item.cutout!.basePath"
                    ngSrcset="160w"
                    sizes="64px"
                    [loaderParams]="{ fallbackWidth: 160 }"
                    alt=""
                    fill
                    class="object-contain p-1.5"
                  />
                </button>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class Hero {
  private readonly facade = inject(LandingFacade);
  private readonly whatsappService = inject(WhatsappService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly hero = this.facade.hero;
  readonly products = this.facade.heroProducts;
  readonly index = this.facade.heroIndex;
  readonly product = this.facade.heroProduct;

  /** Cambio automático activo (se apaga si el usuario elige un pescado o lo pausa). */
  readonly autoplay = signal(true);
  /** Pausa mientras el puntero o el foco están dentro del hero. */
  readonly holding = signal(false);

  private nextId = 1;
  private readonly initial = this.facade.heroProduct();
  readonly backgrounds = signal<HeroLayer[]>(
    this.initial ? [{ id: 0, product: this.initial, leaving: false }] : [],
  );
  readonly fishes = signal<HeroLayer[]>(this.backgrounds());
  readonly wipeOrigin = signal({ x: '50%', y: '100%' });

  readonly wordLayer = computed(() => this.backgrounds().slice(-1));
  readonly letters = computed(() =>
    Array.from((this.product()?.name ?? '').toUpperCase()).map((c) => (c === ' ' ? ' ' : c)),
  );
  /** Tamaño de la palabra gigante para que siempre quepa en una línea. */
  readonly wordSize = computed(() => {
    const chars = Math.max(this.letters().length, 1);
    return `min(clamp(12.875rem, 22svh, 20rem), calc((100vw - var(--hero-gutter, 2.5rem)) / ${(chars * LETTER_WIDTH_EM).toFixed(2)}))`;
  });

  readonly copy = computed(() => {
    const origin = this.product()?.origin;
    return origin ? this.hero().originCopy[origin] : undefined;
  });
  readonly fromPrice = computed(() => {
    const product = this.product();
    return product ? lowestPricePerKg(product) : null;
  });
  readonly whatsappLink = computed(() => this.whatsappService.getLink(this.product()?.name));

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        this.autoplay.set(false);
      }
      const timer = window.setInterval(() => {
        if (this.autoplay() && !this.holding() && document.visibilityState === 'visible') {
          const next = (this.index() + 1) % this.products().length;
          this.show(next, this.swatchElement(next));
        }
      }, this.hero().autoplayMs);
      destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }

  srcset(product: Product): string {
    return (product.cutout?.widths ?? [])
      .filter((width) => width >= 480)
      .map((width) => `${width}w`)
      .join(', ');
  }

  /** El usuario eligió un pescado: se muestra y se detiene el cambio automático. */
  select(index: number, event: MouseEvent): void {
    this.autoplay.set(false);
    this.show(index, event.currentTarget as HTMLElement);
  }

  toggleAutoplay(): void {
    this.autoplay.update((value) => !value);
  }

  private show(index: number, origin: HTMLElement | null): void {
    if (index === this.index()) {
      return;
    }
    this.facade.selectHeroProduct(index);
    const product = this.facade.heroProduct();
    if (!product) {
      return;
    }

    this.wipeOrigin.set(this.originOf(origin));
    const id = this.nextId++;
    this.backgrounds.update((layers) => [...layers.slice(-1), { id, product, leaving: false }]);
    this.fishes.update((layers) => [
      ...layers.slice(-1).map((layer) => ({ ...layer, leaving: true })),
      { id, product, leaving: false },
    ]);
  }

  private swatchElement(index: number): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(`[data-swatch="${index}"]`);
  }

  /** Centro del cuadrito, relativo al hero, para que el círculo de color salga de ahí. */
  private originOf(element: HTMLElement | null): { x: string; y: string } {
    const section = this.host.nativeElement.querySelector('section');
    if (!element || !section) {
      return { x: '50%', y: '100%' };
    }
    const box = element.getBoundingClientRect();
    const area = section.getBoundingClientRect();
    return {
      x: `${Math.round(box.left + box.width / 2 - area.left)}px`,
      y: `${Math.round(box.top + box.height / 2 - area.top)}px`,
    };
  }
}

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { Product } from '../../../../core/models/product.model';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

interface RibbonItem {
  city: string;
  fish?: Product;
}

/**
 * Cinta de ciudades del rediseño: marquesina infinita (30 s por vuelta) con un recorte de
 * pescado entre ciudad y ciudad. Se pausa al pasar el mouse o con su botón (WCAG 2.2.2) y
 * queda quieta con `prefers-reduced-motion`.
 */
@Component({
  selector: 'app-trust-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, SvgIconComponent],
  template: `
    <section
      class="relative overflow-hidden bg-v-azul font-archivo text-white"
      [attr.aria-label]="ribbon().label"
    >
      <p class="sr-only">{{ ribbon().label }}: {{ citiesText() }}.</p>

      <div
        class="ribbon-track flex w-max py-3.5 md:py-3.5 lg:py-5"
        [class.ribbon-paused]="paused()"
        aria-hidden="true"
      >
        @for (copy of copies; track copy) {
          <ul class="flex shrink-0 items-center gap-4 pr-4 lg:gap-6 lg:pr-6">
            @for (item of items(); track $index) {
              <li
                class="text-[2.1875rem] leading-none font-black tracking-[-0.03em] whitespace-nowrap md:text-5xl lg:text-[4rem]"
              >
                {{ item.city }}
              </li>
              @if (item.fish?.cutout; as cutout) {
                <li class="relative h-8.5 w-15 shrink-0 md:h-11 md:w-20 lg:h-15 lg:w-27.5">
                  <img
                    [ngSrc]="cutout.basePath"
                    ngSrcset="160w, 480w"
                    sizes="(min-width: 1024px) 110px, (min-width: 768px) 80px, 60px"
                    [loaderParams]="{ fallbackWidth: 160 }"
                    alt=""
                    fill
                    class="object-contain"
                  />
                </li>
              }
            }
          </ul>
        }
      </div>

      <button
        type="button"
        (click)="paused.set(!paused())"
        class="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-v-azul/80 ring-1 ring-white/40 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden"
        [attr.aria-label]="
          paused() ? 'Reanudar la cinta de ciudades' : 'Pausar la cinta de ciudades'
        "
        [attr.aria-pressed]="paused()"
      >
        <app-svg-icon
          [icon]="paused() ? 'play_arrow' : 'pause'"
          size="16px"
          color="white"
          aria-hidden="true"
        />
      </button>
    </section>
  `,
})
export class TrustBarComponent {
  private readonly facade = inject(LandingFacade);

  protected readonly ribbon = this.facade.trustBar;
  protected readonly paused = signal(false);

  /** Dos copias seguidas: la animación mueve la pista -50% y vuelve al inicio sin salto. */
  protected readonly copies = [0, 1] as const;

  /** Cada ciudad lleva detrás el pescado que le toca, en el orden del hero. */
  protected readonly items = computed<RibbonItem[]>(() => {
    const fishes = this.facade.heroProducts();
    return this.ribbon().cities.map((city, i) => ({
      city,
      fish: fishes.length ? fishes[i % fishes.length] : undefined,
    }));
  });

  protected readonly citiesText = computed(() => this.ribbon().cities.join(', '));
}

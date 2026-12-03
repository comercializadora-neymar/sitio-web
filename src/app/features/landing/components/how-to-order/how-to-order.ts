import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';

/**
 * "Pedir es así de fácil": tres tarjetas `sticky` apiladas. Al hacer scroll cada una se queda
 * pegada bajo la navegación, dejando ver la franja de la anterior, y la siguiente se monta encima.
 */
@Component({
  selector: 'app-how-to-order',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage],
  host: { class: 'block' },
  template: `
    @let data = howToOrder();
    <section
      class="bg-v-crema px-5 pb-18 font-archivo text-v-tinta sm:px-10 md:pt-10 md:pb-30 lg:px-18"
      aria-labelledby="como-pedir-titulo"
    >
      <div class="mx-auto flex max-w-324 flex-col gap-6 lg:gap-10">
        <h2
          id="como-pedir-titulo"
          class="text-[2.5rem] leading-[0.95] font-black tracking-[-0.035em] lg:text-7xl"
        >
          {{ data.title }}
        </h2>

        <ol class="flex flex-col gap-6 md:gap-10">
          @for (step of steps(); track step.number; let i = $index) {
            <li
              class="sticky top-[calc(6rem+var(--i)*3.5rem)] h-80 overflow-hidden rounded-2xl sm:h-100 lg:top-[calc(6rem+var(--i)*6.875rem)] lg:h-135 lg:rounded-none"
              [class]="step.background + ' ' + step.textColor"
              [style.--i]="i"
            >
              <h3
                class="absolute top-4.5 left-5 text-base font-extrabold lg:top-10 lg:left-12 lg:text-[1.375rem]"
              >
                <span class="mr-3 tabular-nums">{{ step.number }}</span
                >{{ step.label }}
              </h3>
              <p
                class="absolute top-13 left-5 max-w-60 text-sm leading-[1.4] lg:top-37.5 lg:left-12 lg:max-w-90 lg:text-xl"
              >
                {{ step.text }}
              </p>
              @if (step.cutoutPath) {
                <div
                  class="absolute top-[30%] right-0 bottom-[26%] left-[20%] lg:top-10 lg:right-[4.3%] lg:bottom-[26%] lg:left-[47.8%]"
                  aria-hidden="true"
                >
                  <img
                    [ngSrc]="step.cutoutPath"
                    ngSrcset="480w, 800w, 1200w"
                    sizes="(min-width: 1024px) 620px, 80vw"
                    alt=""
                    fill
                    class="object-contain"
                  />
                </div>
              }
              <p
                class="absolute bottom-3 left-4 text-[clamp(2.75rem,13vw,11.25rem)] leading-none font-black tracking-[-0.045em] whitespace-nowrap select-none lg:bottom-7.5 lg:left-10"
                aria-hidden="true"
              >
                {{ step.label }}
              </p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class HowToOrder {
  private readonly facade = inject(LandingFacade);

  protected readonly howToOrder = this.facade.howToOrder;

  /** Cada paso con la ruta del recorte del producto que lo ilustra. */
  protected readonly steps = computed(() => {
    const products = this.facade.productItems();
    return this.howToOrder().steps.map((step) => ({
      ...step,
      cutoutPath: products.find((p) => p.slug === step.cutout)?.cutout?.basePath,
    }));
  });
}

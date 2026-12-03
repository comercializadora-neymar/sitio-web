import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Product } from '../../../../core/models/product.model';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { WhatsappButton } from '../../../../shared/components/whatsapp-button/whatsapp-button';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { ICON_PATHS } from '../../../../shared/icons/icon-paths';

export interface BulkOffer {
  eyebrow: string;
  title: string;
  presentation: string;
  description: string;
  benefits: readonly { icon: keyof typeof ICON_PATHS; title: string; detail: string }[];
  cutouts: readonly string[];
  note: string;
  ctaText: string;
  whatsappTopic: string;
}

/** Franjas de color de la tarjeta, en el orden de los productos del hero. */
const STRIPES = ['bg-v-azul', 'bg-v-amarillo', 'bg-v-naranja', 'bg-v-rosa', 'bg-v-celeste'];

/** Posición de cada recorte apilado (bagre inclinado, cachama atrás, mojarra al frente). */
const FISH_LAYOUT = [
  'left-0 top-[18%] h-[68%] w-[68%] rotate-8',
  'left-[40%] top-[9%] h-[91%] w-[60%]',
  'left-[28%] top-[42%] h-[55%] w-[50%] -rotate-4',
];

/** Tarjeta "Surtido por mayor": misma estructura de 4 filas que las de producto. */
@Component({
  selector: 'app-bulk-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, WhatsappButton, SvgIconComponent],
  host: {
    class:
      'group row-span-4 mb-5 grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-[18px] bg-white font-archivo text-v-tinta lg:mb-7',
  },
  template: `
    @let o = offer();
    <div class="relative h-57.5 sm:h-52.5 lg:h-70" aria-hidden="true">
      <div
        class="absolute inset-x-0 bottom-0 flex h-[57%] origin-bottom transition-transform duration-300 group-hover:scale-y-[1.06] group-focus-within:scale-y-[1.06] motion-reduce:transition-none"
      >
        @for (stripe of stripes; track stripe) {
          <div class="flex-1" [class]="stripe"></div>
        }
      </div>
      <div
        class="absolute inset-x-[5%] top-[3.5%] h-[78%] transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-2 group-focus-within:-translate-y-2 group-focus-within:rotate-2 motion-reduce:transition-none"
      >
        @for (fish of fishes(); track fish.layout) {
          <div class="absolute" [class]="fish.layout">
            <img
              [ngSrc]="fish.basePath"
              ngSrcset="480w, 800w"
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 35vw, 70vw"
              alt=""
              fill
              class="object-contain"
            />
          </div>
        }
      </div>
    </div>

    <div class="flex flex-col gap-2 px-5 pt-4.5 lg:px-6 lg:pt-5.5">
      <p
        class="hidden text-[0.6875rem] font-bold tracking-[0.14em] text-v-tinta/60 uppercase lg:block"
      >
        {{ o.eyebrow }}
      </p>
      <h3 class="text-[1.625rem] leading-tight font-black tracking-[-0.03em] lg:text-[1.875rem]">
        {{ o.title }}
      </h3>
      <p class="hidden text-xs font-semibold text-v-tinta/65 lg:block">{{ o.presentation }}</p>
      <p class="text-sm leading-[1.45] text-v-tinta/80 lg:text-[0.9375rem]">{{ o.description }}</p>
    </div>

    <ul class="grid grid-cols-3 gap-1.5 px-5 pt-5.5 lg:px-6 lg:pt-7.5">
      @for (benefit of o.benefits; track benefit.title) {
        <li
          class="flex flex-col items-center gap-0.5 rounded-[10px] border border-v-tinta/13 bg-v-crema px-1 py-2 text-center"
        >
          <app-svg-icon class="text-marino" [icon]="benefit.icon" size="14px" aria-hidden="true" />
          <span class="text-[0.8125rem] font-extrabold">{{ benefit.title }}</span>
          <span class="text-[0.625rem] text-v-tinta/65">{{ benefit.detail }}</span>
        </li>
      }
    </ul>

    <div class="flex items-center justify-between gap-3 px-5 pt-4.5 pb-5 lg:px-6 lg:pb-6">
      <p class="text-base font-black">{{ o.note }}</p>
      <app-whatsapp-button
        [href]="link()"
        [label]="o.ctaText"
        size="sm"
        [ariaLabel]="
          o.ctaText + ' ' + o.whatsappTopic + ' por WhatsApp (se abre en una pestaña nueva)'
        "
      />
    </div>
  `,
})
export class BulkCard {
  private readonly whatsapp = inject(WhatsappService);

  readonly offer = input.required<BulkOffer>();
  /** Productos del catálogo, para tomar los recortes que pide `offer.cutouts`. */
  readonly products = input<readonly Product[]>([]);

  protected readonly stripes = STRIPES;

  protected readonly fishes = computed(() =>
    this.offer()
      .cutouts.map((slug) => this.products().find((p) => p.slug === slug)?.cutout?.basePath)
      .filter((basePath): basePath is string => !!basePath)
      .slice(0, FISH_LAYOUT.length)
      .map((basePath, i) => ({ basePath, layout: FISH_LAYOUT[i] })),
  );

  protected readonly link = computed(() => this.whatsapp.getLink(this.offer().whatsappTopic));
}

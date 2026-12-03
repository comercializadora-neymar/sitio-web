import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Product, ProductSize } from '../../../../core/models/product.model';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { CopPricePipe } from '../../../../shared/pipes/cop-price.pipe';
import { WhatsappButton } from '../../../../shared/components/whatsapp-button/whatsapp-button';

/**
 * Tarjeta del catálogo: pescado sobre un bloque de color, chips de talla seleccionables
 * (radios nativos, Grande por defecto) y botón "Pedir" con la talla elegida en el mensaje.
 * Ocupa 4 filas del `subgrid` del catálogo para que las filas queden alineadas entre tarjetas.
 */
@Component({
  selector: 'app-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, CopPricePipe, WhatsappButton],
  host: {
    class:
      'group row-span-4 mb-5 grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-[18px] bg-white font-archivo text-v-tinta lg:mb-7',
  },
  template: `
    @let p = product();
    <div class="relative h-57.5 sm:h-52.5 lg:h-70" aria-hidden="true">
      <div
        class="absolute inset-x-0 bottom-0 h-[57%] origin-bottom transition-transform duration-300 group-hover:scale-y-[1.06] group-focus-within:scale-y-[1.06] motion-reduce:transition-none"
        [class]="p.theme?.background"
      ></div>
      @if (p.cutout; as cutout) {
        <div
          class="absolute inset-x-0 top-3 bottom-3 transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-2 group-focus-within:-translate-y-2 group-focus-within:rotate-2 motion-reduce:transition-none lg:top-2.5 lg:bottom-5"
        >
          <img
            [ngSrc]="cutout.basePath"
            ngSrcset="480w, 800w"
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
            alt=""
            fill
            class="object-contain"
          />
        </div>
      }
    </div>

    <div class="flex flex-col gap-2 px-5 pt-4.5 lg:px-6 lg:pt-5.5">
      @if (originLabel()) {
        <p
          class="hidden text-[0.6875rem] font-bold tracking-[0.14em] text-v-tinta/60 uppercase lg:block"
        >
          {{ originLabel() }}
        </p>
      }
      <h3 class="text-[1.625rem] leading-tight font-black tracking-[-0.03em] lg:text-[1.875rem]">
        {{ p.name }}
      </h3>
      @if (p.presentation) {
        <p class="hidden text-xs font-semibold text-v-tinta/65 lg:block">{{ p.presentation }}</p>
      }
      <p class="text-sm leading-[1.45] text-v-tinta/80 lg:text-[0.9375rem]">
        {{ p.shortDescription || p.description }}
      </p>
    </div>

    <fieldset class="grid min-w-0 grid-cols-3 gap-1.5 px-5 pt-5.5 lg:px-6 lg:pt-7.5">
      <legend class="sr-only">Talla de {{ p.name }}</legend>
      @for (size of sizes(); track size.label; let i = $index) {
        <label
          class="group/chip flex cursor-pointer flex-col items-center gap-0.5 rounded-[10px] border border-v-tinta/13 bg-v-crema px-1 py-2 text-center transition-colors hover:border-v-tinta/40 has-[:checked]:border-marino has-[:checked]:bg-marino has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-v-tinta motion-reduce:transition-none"
        >
          <input
            type="radio"
            class="sr-only"
            [name]="'talla-' + (p.slug || p.name)"
            [checked]="i === selectedIndex()"
            (change)="selected.set(i)"
          />
          <span
            class="text-[0.6875rem] font-semibold text-v-tinta/65 group-has-[:checked]/chip:text-white/80"
          >
            {{ size.label }}
          </span>
          <span
            class="text-[0.9375rem] font-extrabold tabular-nums group-has-[:checked]/chip:text-white"
          >
            {{ size.pricePerKg | copPrice }}<span class="sr-only"> por kilo</span>
          </span>
          <span class="text-[0.625rem] text-v-tinta/65 group-has-[:checked]/chip:text-white/70">
            {{ size.weightRange }}
          </span>
        </label>
      }
    </fieldset>

    <div class="flex items-center justify-between gap-3 px-5 pt-4.5 pb-5 lg:px-6 lg:pb-6">
      @if (selectedSize(); as size) {
        <p class="text-base font-black tabular-nums">
          {{ size.label }} · {{ size.pricePerKg | copPrice }}/kg
        </p>
      } @else {
        <p class="text-base font-black tabular-nums">{{ p.price | copPrice }}/kg</p>
      }
      <app-whatsapp-button
        [href]="orderLink()"
        label="Pedir"
        size="sm"
        [ariaLabel]="orderLabel()"
      />
    </div>
  `,
})
export class ProductCard {
  private readonly whatsapp = inject(WhatsappService);

  readonly product = input.required<Product>();
  /** Texto del origen, p. ej. 'Río Magdalena'. */
  readonly originLabel = input<string>('');

  protected readonly sizes = computed<readonly ProductSize[]>(() => this.product().sizes ?? []);

  /** Talla elegida; sin elección se muestra la Grande (la última), como en el diseño. */
  protected readonly selected = signal<number | null>(null);
  protected readonly selectedIndex = computed(() => this.selected() ?? this.sizes().length - 1);
  protected readonly selectedSize = computed<ProductSize | undefined>(
    () => this.sizes()[this.selectedIndex()],
  );

  private readonly orderTopic = computed(() => {
    const size = this.selectedSize();
    return size ? `${this.product().name} talla ${size.label}` : this.product().name;
  });

  protected readonly orderLink = computed(() => this.whatsapp.getLink(this.orderTopic()));
  protected readonly orderLabel = computed(
    () => `Pedir ${this.orderTopic()} por WhatsApp (se abre en una pestaña nueva)`,
  );
}

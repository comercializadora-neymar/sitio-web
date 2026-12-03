import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { WhatsappButton } from '../../../../shared/components/whatsapp-button/whatsapp-button';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

/**
 * "¿Para qué lo necesitas?": pestañas (lista grande en escritorio, píldoras en móvil) que
 * cambian una tarjeta. La tarjeta entra deslizando en vertical y el bloque cambia de color.
 * Teclado: flechas, Inicio y Fin (patrón de pestañas WAI-ARIA).
 */
@Component({
  selector: 'app-uses',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, WhatsappButton, SvgIconComponent],
  host: { class: 'block' },
  template: `
    @let data = uses();
    @let item = current();
    <section
      class="bg-v-crema px-5 pt-6 pb-18 font-archivo text-v-tinta sm:px-10 lg:pt-20 lg:pb-30 lg:px-18"
      aria-labelledby="para-que-titulo"
    >
      <div
        class="mx-auto flex max-w-324 flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16"
      >
        <div class="flex min-w-0 flex-col gap-6 lg:gap-9">
          <h2
            id="para-que-titulo"
            class="text-[2.5rem] leading-[0.95] font-black tracking-[-0.035em] lg:whitespace-pre-line lg:text-7xl"
          >
            {{ data.title }}
          </h2>

          <div
            role="tablist"
            [attr.aria-label]="data.listLabel"
            class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            @for (use of data.items; track use.id; let i = $index) {
              <button
                type="button"
                role="tab"
                [id]="'uso-' + use.id"
                aria-controls="uso-panel"
                [attr.aria-selected]="i === index()"
                [tabIndex]="i === index() ? 0 : -1"
                (click)="select(i)"
                (keydown)="onKeydown($event)"
                (mouseenter)="select(i)"
                class="flex shrink-0 items-center gap-3 rounded-full border border-v-tinta/20 bg-white px-4 py-1.5 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta aria-selected:border-v-tinta aria-selected:bg-v-tinta aria-selected:text-white lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:leading-[1.1] lg:font-extrabold lg:tracking-[-0.025em] lg:text-v-tinta/55 lg:hover:text-v-tinta lg:aria-selected:bg-transparent lg:aria-selected:text-v-tinta lg:text-[2.5rem] motion-reduce:transition-none"
              >
                @if (i === index()) {
                  <app-svg-icon
                    class="hidden lg:block"
                    icon="arrow_forward"
                    size="30px"
                    aria-hidden="true"
                  />
                }
                {{ use.label }}
              </button>
            }
          </div>

          <div class="hidden gap-2 lg:flex">
            <button
              type="button"
              (click)="select(index() - 1)"
              [attr.aria-label]="data.prevLabel"
              class="flex size-10 items-center justify-center rounded-[10px] border-[1.5px] border-v-tinta transition-colors hover:bg-v-tinta hover:text-v-crema focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
            >
              <app-svg-icon icon="arrow_back" size="18px" aria-hidden="true" />
            </button>
            <button
              type="button"
              (click)="select(index() + 1)"
              [attr.aria-label]="data.nextLabel"
              class="flex size-10 items-center justify-center rounded-[10px] border-[1.5px] border-v-tinta transition-colors hover:bg-v-tinta hover:text-v-crema focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
            >
              <app-svg-icon icon="arrow_forward" size="18px" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id="uso-panel"
          role="tabpanel"
          [attr.aria-labelledby]="'uso-' + item.id"
          class="relative isolate flex flex-col overflow-hidden rounded-2xl transition-colors duration-500 lg:block lg:w-[min(40rem,55%)] lg:shrink-0 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:h-130 motion-reduce:transition-none"
          [class]="item.background + ' ' + item.textColor"
        >
          <div
            class="absolute inset-x-0 bottom-0 -z-10 hidden h-[77%] transition-colors duration-500 lg:block motion-reduce:transition-none"
            [class]="item.background"
            aria-hidden="true"
          ></div>
          @for (shown of [item]; track shown.id) {
            <div
              class="uses-slide relative aspect-[350/215] lg:absolute lg:top-0 lg:right-5 lg:aspect-auto lg:h-[81%] lg:w-[50%]"
            >
              <img
                [ngSrc]="shown.image"
                ngSrcset="400w, 800w"
                sizes="(min-width: 768px) 320px, 100vw"
                [alt]="shown.imageAlt"
                fill
                class="object-cover lg:rounded-[4px]"
              />
            </div>
            <div
              class="uses-slide flex flex-col gap-2.5 p-5 lg:absolute lg:bottom-[14%] lg:left-9 lg:w-[40%] lg:p-0"
            >
              <h3
                class="text-[1.75rem] leading-none font-black tracking-[-0.035em] lg:text-[2.5rem]"
              >
                {{ shown.label }}
              </h3>
              <p class="text-sm leading-[1.45] opacity-90 lg:text-[0.9375rem]">{{ shown.text }}</p>
              <app-whatsapp-button
                class="mt-1"
                [href]="link(shown.whatsappTopic)"
                [label]="shown.ctaText"
                size="sm"
              />
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Uses {
  private readonly facade = inject(LandingFacade);
  private readonly whatsapp = inject(WhatsappService);

  protected readonly uses = this.facade.uses;
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.uses().items[this.index()]);

  /** Selecciona una opción; los índices fuera de rango dan la vuelta. */
  select(i: number): void {
    const total = this.uses().items.length;
    this.index.set(((i % total) + total) % total);
  }

  protected link(topic: string): string {
    return this.whatsapp.getLink(topic);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.uses().items.length;
    const moves: Record<string, number> = {
      ArrowRight: this.index() + 1,
      ArrowDown: this.index() + 1,
      ArrowLeft: this.index() - 1,
      ArrowUp: this.index() - 1,
      Home: 0,
      End: total - 1,
    };
    const target = moves[event.key];
    if (target === undefined) {
      return;
    }
    event.preventDefault();
    this.select(target);
    const list = (event.currentTarget as HTMLElement).parentElement;
    const tabs = list?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [];
    tabs[this.index()]?.focus();
  }
}

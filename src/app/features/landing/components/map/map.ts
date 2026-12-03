import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { LandingFacade } from '../../data-access/landing.facade';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

/** "Visítanos": dirección, horarios, teléfono, "Cómo llegar" y el mapa a todo el ancho. */
@Component({
  selector: 'app-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, SvgIconComponent],
  host: { class: 'block' },
  template: `
    @let data = mapData();
    <section
      id="ubicacion"
      class="bg-v-amarillo font-archivo text-v-tinta"
      aria-labelledby="visitanos-titulo"
    >
      <div
        class="mx-auto flex max-w-324 items-center gap-12 px-5 pt-16 pb-10 sm:px-10 lg:box-content lg:px-18 lg:pt-25 lg:pb-20"
      >
        <div class="flex min-w-0 flex-1 flex-col gap-4 lg:gap-5.5">
          <h2
            id="visitanos-titulo"
            class="text-[2.5rem] leading-none font-black tracking-[-0.035em] lg:text-[5rem]"
          >
            {{ data.title }}
          </h2>
          <address
            class="text-[1.375rem] leading-[1.15] font-extrabold tracking-[-0.015em] not-italic lg:text-[1.875rem]"
          >
            @for (line of data.addressLines; track line) {
              <span class="block">{{ line }}</span>
            }
          </address>

          <dl class="text-[0.9375rem] lg:max-w-115">
            @for (slot of data.schedule; track slot.day) {
              <div class="flex justify-between gap-4 border-b-[1.5px] border-v-tinta py-2.5">
                <dt class="font-bold">{{ slot.day }}</dt>
                <dd>{{ slot.hours }}</dd>
              </div>
            }
          </dl>

          <p class="hidden text-[0.9375rem] font-semibold lg:block">
            {{ data.phoneLabel }}:
            <a [href]="'tel:' + contact.phonePrimary" class="underline-offset-2 hover:underline">{{
              contact.phoneStringPrimary
            }}</a>
          </p>

          <!-- Celular y tableta: icono en cuadro negro + etiqueta blanca; escritorio: botón con borde -->
          <a
            [href]="data.directionsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group mt-1 inline-flex w-fit items-stretch overflow-hidden rounded-[10px] text-[0.9375rem] font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta lg:mt-0 lg:items-center lg:gap-2.5 lg:border-[1.5px] lg:border-v-tinta lg:px-4.5 lg:py-3 lg:hover:bg-v-tinta lg:hover:text-v-amarillo motion-reduce:transition-none"
          >
            <span
              class="flex w-11 items-center justify-center bg-v-tinta text-white lg:w-auto lg:bg-transparent lg:text-current"
              aria-hidden="true"
            >
              <app-svg-icon icon="location" size="18px" />
            </span>
            <span
              class="flex items-center bg-white px-4 py-3 group-hover:bg-v-crema lg:bg-transparent lg:p-0 lg:group-hover:bg-transparent"
            >
              {{ data.directionsText }}
              <span class="sr-only"> en Google Maps (se abre en una pestaña nueva)</span>
            </span>
          </a>
        </div>

        @if (cutoutPath(); as path) {
          <div class="relative hidden h-115 w-140 shrink-0 lg:block" aria-hidden="true">
            <div class="absolute top-10 left-20 size-100 rounded-full bg-v-naranja"></div>
            <div class="absolute inset-x-0 top-15 h-90">
              <img
                [ngSrc]="path"
                ngSrcset="800w, 1200w"
                sizes="560px"
                alt=""
                fill
                class="object-contain"
              />
            </div>
          </div>
        }
      </div>

      <div class="h-60 bg-[#E6E3DC] lg:h-90">
        <iframe
          [src]="safeMapUrl()"
          [title]="data.mapTitle"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
          class="block size-full border-0"
        ></iframe>
      </div>
    </section>
  `,
})
export class MapComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly facade = inject(LandingFacade);

  protected readonly contact = APP_SHARED_INFO.contact;
  readonly mapData = this.facade.map;
  readonly safeMapUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.mapData().embedUrl),
  );
  protected readonly cutoutPath = computed(
    () =>
      this.facade.productItems().find((p) => p.slug === this.mapData().cutout)?.cutout?.basePath,
  );
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LandingFacade } from '../../data-access/landing.facade';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';

/** Posición y giro de cada etiqueta en escritorio (en móvil se apilan con sangría alterna). */
const TAG_LAYOUT = [
  { position: 'mr-6 xl:top-[12.5%] xl:left-[9%]', rotation: '-6deg', delay: '0s' },
  { position: 'ml-6 xl:top-[30.7%] xl:left-[43%]', rotation: '5deg', delay: '-1.3s' },
  { position: 'mr-6 xl:top-[59.7%] xl:left-[13%]', rotation: '-3deg', delay: '-2.6s' },
];

/**
 * "Lo que dicen en el puerto": testimonios como etiquetas colgadas de una argolla que se
 * balancean (±3°, 4 s). En escritorio quedan regadas; en móvil, apiladas.
 */
@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective],
  host: { class: 'block' },
  template: `
    @let data = testimonials();
    <section
      class="overflow-hidden bg-v-rosa px-5 pt-16 pb-18 font-archivo text-v-tinta sm:px-10 lg:px-18 xl:py-0"
      aria-labelledby="testimonios-titulo"
    >
      <div
        class="mx-auto flex max-w-324 flex-col gap-5 md:gap-10 xl:h-180 xl:flex-row xl:items-center xl:gap-5"
      >
        <header class="flex flex-col gap-4 xl:w-130 xl:shrink-0">
          <h2
            id="testimonios-titulo"
            class="text-[2.5rem] leading-[0.95] font-black tracking-[-0.035em] lg:whitespace-pre-line lg:text-[5rem]"
          >
            {{ data.title }}
          </h2>
          <p class="text-[0.9375rem] text-v-tinta/75">{{ data.subtitle }}</p>
        </header>

        <ul
          class="mx-auto flex w-full max-w-xl flex-col gap-5 xl:relative xl:mx-0 xl:h-full xl:max-w-none xl:flex-1"
        >
          @for (item of data.items; track item.name; let i = $index) {
            <li
              class="tag-swing xl:absolute xl:w-85"
              [class]="layout[i % layout.length].position"
              [style.--r]="layout[i % layout.length].rotation"
              [style.animation-delay]="layout[i % layout.length].delay"
            >
              <figure appFadeInUp [delay]="i * 150" class="relative flex items-center">
                <span
                  class="absolute top-4 left-5 z-10 size-4.5 rounded-full border-2 border-[#C9C9C9] xl:static xl:-mr-3.5 xl:size-13.5 xl:shrink-0 xl:border-[5px]"
                  aria-hidden="true"
                ></span>
                <div
                  class="flex w-full flex-col gap-2.5 rounded-[4px] bg-crema p-5.5 pt-11 shadow-[0_10px_24px_rgb(0_0_0/0.15)] xl:pt-5.5"
                >
                  <blockquote class="text-[1.0625rem] leading-[1.3] font-bold">
                    “{{ item.text }}”
                  </blockquote>
                  <figcaption class="text-xs font-semibold text-v-tinta/65">
                    {{ item.name }} · {{ item.city }}
                  </figcaption>
                </div>
              </figure>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class TestimonialsComponent {
  protected readonly testimonials = inject(LandingFacade).testimonials;
  protected readonly layout = TAG_LAYOUT;
}

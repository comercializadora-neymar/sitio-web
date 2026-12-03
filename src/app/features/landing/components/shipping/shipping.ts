import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LandingFacade } from '../../data-access/landing.facade';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';

/** "Llegamos a tu ciudad": horario de pedidos, domicilio en Magangué y envíos al resto del país. */
@Component({
  selector: 'app-shipping',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective],
  host: { class: 'block' },
  template: `
    @let data = shipping();
    <section
      class="bg-v-crema px-5 pt-6 pb-18 font-archivo text-v-tinta sm:px-10 md:pt-24 md:pb-30 lg:px-18"
      aria-labelledby="envios-titulo"
    >
      <div class="mx-auto flex max-w-324 flex-col gap-8 lg:gap-12">
        <h2
          id="envios-titulo"
          class="text-[2.5rem] leading-[0.95] font-black tracking-[-0.035em] lg:whitespace-pre-line lg:text-7xl"
        >
          {{ data.title }}
        </h2>

        <dl class="grid gap-5 md:grid-cols-3 md:gap-10">
          @for (fact of data.facts; track fact.label; let i = $index) {
            <div
              appFadeInUp
              [delay]="i * 100"
              class="flex flex-col gap-2 border-t-[1.5px] border-v-tinta pt-4"
            >
              <dt class="text-[0.8125rem] text-v-tinta/65">{{ fact.label }}</dt>
              <dd class="text-xl font-extrabold tracking-[-0.02em] lg:text-[1.625rem]">
                {{ fact.value }}
              </dd>
            </div>
          }
        </dl>

        <p class="max-w-180 text-base leading-normal text-v-tinta/75">{{ data.note }}</p>
      </div>
    </section>
  `,
})
export class Shipping {
  protected readonly shipping = inject(LandingFacade).shipping;
}

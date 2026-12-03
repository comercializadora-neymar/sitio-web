import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { WhatsappButton } from '../../../../shared/components/whatsapp-button/whatsapp-button';

/** Cierre: "¿Qué vas a pedir hoy?" sobre naranja, con un bagre grande que entra deslizando. */
@Component({
  selector: 'app-cta-final',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, WhatsappButton],
  host: { class: 'block' },
  template: `
    <section
      class="relative isolate h-140 overflow-hidden bg-v-naranja font-archivo text-white sm:h-160"
      aria-labelledby="cierre-titulo"
    >
      <div
        class="mx-auto flex h-full max-w-324 flex-col items-start gap-10 px-5 pt-16 sm:px-10 lg:box-content lg:gap-25 lg:px-18 lg:pt-27.5"
      >
        <h2
          id="cierre-titulo"
          class="max-w-160 text-[3.5rem] leading-[0.95] font-black tracking-[-0.04em] text-balance sm:text-[5.25rem] lg:text-[7.5rem]"
        >
          {{ cta().title }}
        </h2>
        <app-whatsapp-button [href]="link" size="lg" />
      </div>

      @if (cutoutPath(); as path) {
        <div
          class="cta-fish absolute -bottom-12 -left-[4%] -z-10 h-87 w-[128%] -rotate-6 sm:-bottom-10 sm:left-[3%] sm:h-90 sm:w-[105%] lg:top-30 lg:-right-29 lg:bottom-auto lg:left-auto lg:h-[41.3rem] lg:w-[65.8rem]"
          aria-hidden="true"
        >
          <img
            [ngSrc]="path"
            ngSrcset="800w, 1200w, 1600w"
            sizes="(min-width: 1024px) 1053px, 130vw"
            alt=""
            fill
            class="object-contain"
          />
        </div>
      }
    </section>
  `,
})
export class CtaFinalComponent {
  private readonly facade = inject(LandingFacade);

  protected readonly cta = this.facade.ctaFinal;
  protected readonly link = inject(WhatsappService).getLink();
  protected readonly cutoutPath = computed(
    () => this.facade.productItems().find((p) => p.slug === this.cta().cutout)?.cutout?.basePath,
  );
}

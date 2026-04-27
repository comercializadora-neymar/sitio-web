import {
  Component,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-cta-final',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="bg-marino py-16 px-6 sm:px-8 lg:px-12">
     <div class="max-w-6xl mx-auto grid grid-cols-1 gap-6 lg:gap-10 lg:grid-cols-2 items-center">
    <div class="text-center lg:text-left">
        <h2 class="text-3xl sm:text-4xl font-serif font-bold text-crema mb-3 sm:mb-4">
          {{ ctaFinal().title }}
        </h2>
        <p class="text-crema text-lg sm:text-xl mb-8 sm:mb-10">
          {{ ctaFinal().subtitle }}
        </p>

      </div>
       <a
          [href]="ctaFinal().ctaLink"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto sm:min-w-[16rem] justify-self-center lg:justify-self-end bg-naranja hover:bg-naranja-oscuro text-white font-sans text-center font-semibold py-3 sm:py-4 px-8 sm:px-10 rounded transition-colors duration-300 inline-flex items-center justify-center"
        >
          {{ ctaFinal().ctaText }} →
        </a>
        </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaFinalComponent {
  private readonly facade = inject(LandingFacade);
  ctaFinal = this.facade.ctaFinal;
}

import {
  Component,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, FadeInUpDirective],
  template: `
    <section
      id="testimonios"
      class="bg-arena border-y border-beige py-16 sm:py-20 px-6 sm:px-8 lg:px-12"
    >
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <p appFadeInUp class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3">
            — TESTIMONIOS —
          </p>
          <h2 appFadeInUp class="text-3xl sm:text-4xl font-serif font-bold text-marino mb-4">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          @for (item of testimonials().items; track item.name) {
            <div class="bg-crema border border-beige rounded-lg overflow-hidden" appFadeInUp>
              <div class="aspect-4/3 bg-arena flex items-center justify-center overflow-hidden">
                <img
                  [ngSrc]="item.imageUrl"
                  [alt]="item.name + ' desde ' + item.city"
                  width="300"
                  height="225"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="p-6">
                <p class="text-marron text-sm sm:text-base italic mb-4">
                  "{{ item.text }}"
                </p>
                <div class="border-t border-beige pt-4">
                  <p class="font-serif font-semibold text-marino">{{ item.name }}</p>
                  <p class="text-marron-suave text-sm">{{ item.city }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsComponent {
  private readonly facade = inject(LandingFacade);
  testimonials = this.facade.testimonials;
}

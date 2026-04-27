import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { LandingFacade } from '../../data-access/landing.facade';
import { SvgIconComponent } from "../../../../shared/icons/svg-icon.component";

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, FadeInUpDirective, SvgIconComponent],
  template: `
    <section class="bg-arena border-y border-beige py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div class="max-w-6xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <!-- Imagen -->
          <div appFadeInUp class="aspect-4/3 overflow-hidden rounded-lg">
            <img
              [ngSrc]="aboutData().imageUrl"
              [alt]="aboutData().imageAlt"
              width="500"
              height="400"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Texto -->
          <div appFadeInUp [delay]="100">
            <p class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3">
              {{ aboutData().badge }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-serif font-bold text-marino mb-4">
              {{ aboutData().title }}
            </h2>
            <p class="text-marron-claro text-base sm:text-lg leading-relaxed mb-6">
              {{ aboutData().description }}
            </p>
           <!-- <a
              href="#pescadores"
              class="inline-block text-naranja font-sans font-semibold text-sm hover:text-naranja-oscuro transition-colors border-b-2 border-naranja pb-1"
            >
              {{ aboutData().linkText }}
            </a> -->
            <div class="flex flex-col gap-6 mt-6">
              @for (commitment of aboutData().commitments; track commitment.title; let i = $index) {
                <div class="flex items-center gap-4" appFadeInUp [delay]="100 + i * 100">
                  <div class="size-10 p-2 bg-crema border border-naranja rounded shrink-0">
                    <app-svg-icon
                      [icon]="commitment.icon"
                      class="text-naranja"
                      size="24px"
                    ></app-svg-icon>
                  </div>
                  <div>
                    <h3 class="text-base font-medium text-marino">{{ commitment.title }}</h3>
                    <p class="text-sm text-marron-claro leading-relaxed">
                      {{ commitment.description }}
                    </p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  private readonly landingFacade = inject(LandingFacade);
  readonly aboutData = this.landingFacade.about;
}

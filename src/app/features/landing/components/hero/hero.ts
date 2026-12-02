import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NavigationService } from '../../../../core/services/navigation.service';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, FadeInUpDirective],
  template: `
    <section class="bg-marino pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32 px-6 sm:px-8 lg:px-12 relative overflow-hidden md:min-h-[75vh]">
      <div class="max-w-6xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <!-- Contenido -->
          <div>
            <p appFadeInUp [delay]="50" class="text-naranja text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-4 border border-naranja bg-naranja/20 rounded-xl px-2 sm:px-4 py-1.5 inline-block">
              {{ heroData().badge }}
            </p>

            <h1 appFadeInUp [delay]="100" class="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-crema mb-4 leading-tight">
              {{ heroData().title }}
            </h1>

            <p appFadeInUp [delay]="150" class="text-crema text-base sm:text-lg mb-8 leading-relaxed max-w-xl">
              {{ heroData().subtitle }}
            </p>

            <div appFadeInUp [delay]="200" class="flex flex-col sm:flex-row gap-4">
              @for (button of heroData().ctaButtons; track button.label) {
                <button
                  type="button"
                  (click)="scrollToSection(button.href)"
                  [class]="button.type === 'primary'
                    ? 'bg-naranja hover:bg-naranja-oscuro text-white font-sans font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl transition-colors duration-300'
                    : 'border-2 border-crema text-crema hover:bg-crema/10 font-sans font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl transition-colors duration-300'"
                >
                  {{ button.label }}
                </button>
              }
            </div>
          </div>

          <!-- Imagen -->
          <div appFadeInUp [delay]="250" class="relative">
            <div class="bg-marino-medio rounded-lg overflow-hidden aspect-4/3 sm:aspect-video lg:aspect-auto lg:h-96 flex items-center justify-center">
              <img
                [ngSrc]="heroData().imageUrl"
                [alt]="heroData().imageAlt"
                width="500"
                height="400"
                priority
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  private readonly navigationService = inject(NavigationService);
  private readonly landingFacade = inject(LandingFacade);
  readonly heroData = this.landingFacade.hero;

  scrollToSection(href: string) {
    this.navigationService.scrollToSection(href);
  }
}

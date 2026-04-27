import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-services',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective, SvgIconComponent],
  template: `
    <section class="bg-crema py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-12">
          <p class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3" appFadeInUp>
            {{ servicesData().badge }}
          </p>
          <h2 class="text-3xl sm:text-4xl font-serif font-bold text-marino" appFadeInUp>
            {{ servicesData().title }}
          </h2>
        </div>

        <!-- Grid de servicios -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          @for (service of servicesData().items; track service.title; let i = $index) {
            <div
              appFadeInUp
              [delay]="i * 100"
              class="bg-arena rounded-lg overflow-hidden border-t-4 border-naranja p-6 flex flex-col"
            >
              <app-svg-icon
                [icon]="service.icon"
                size="40px"
                [color]="'#F0781E'"
                class="mb-4"
              ></app-svg-icon>
              <h3 class="text-lg font-serif font-bold text-marino mb-3">
                {{ service.title }}
              </h3>
              <p class="text-marron-claro text-sm leading-relaxed flex-1">
                {{ service.description }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Services {
  private readonly landingFacade = inject(LandingFacade);
  readonly servicesData = this.landingFacade.services;
  // Fixed: Icon names matching
}

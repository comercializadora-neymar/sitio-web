import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { LandingFacade } from '../../data-access/landing.facade';

@Component({
  selector: 'app-services',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective, SvgIconComponent],
  template: `
    <section class="py-16 overflow-hidden">
      <div class="container max-w-7xl mx-auto px-4">
        <h2
          class="text-3xl md:text-4xl font-bold text-gray-900 text-center mx-auto"
          appFadeInUp
        >
          {{ servicesData().title }}
        </h2>
        <p
          class="text-lg text-gray-600 text-justify tracking-tight leading-relaxed mt-4"
          appFadeInUp
          [delay]="100"
          [innerHTML]="formattedDescription()"
        ></p>

        <div class="flex items-stretch justify-center not-lg:flex-wrap gap-8 mt-16 px-4 md:px-0">
          @for (service of servicesData().items; track service.title; let i = $index) {
            <div
              class="flex flex-col text-center items-center rounded-2xl p-8 border bg-white shadow-xl hover:-translate-y-1 transition-transform duration-300 gap-6 lg:max-w-sm w-full"
              [class]="service.theme.containerBorder + ' ' + service.theme.containerShadow"
              appFadeInUp
              [delay]="200 + i * 100"
            >
              <div
                class="p-6 aspect-square rounded-full flex items-center justify-center"
                [class]="service.theme.iconBg + ' ' + service.theme.iconColor"
              >
                <app-svg-icon
                  [icon]="service.icon"
                  size="32px"
                  class="stroke-current"
                  stroke-width="2"
                ></app-svg-icon>
              </div>
              <div class="space-y-4 flex-1">
                <h3 class="text-xl font-bold text-gray-900">{{ service.title }}</h3>
                <p class="text-base text-gray-600 leading-relaxed">
                  {{ service.description }}
                </p>
              </div>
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
  readonly formattedDescription = computed(() => this.servicesData().description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
}

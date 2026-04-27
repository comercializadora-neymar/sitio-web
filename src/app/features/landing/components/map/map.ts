import { ChangeDetectionStrategy, Component, inject, computed } from '@angular/core';
import { FadeInUpDirective } from '../../../../shared/directives/fade-in-up.directive';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { DomSanitizer } from '@angular/platform-browser';
import { LandingFacade } from '../../data-access/landing.facade';
import { APP_SHARED_INFO } from '../../../../core/config/app-info';

@Component({
  selector: 'app-map',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInUpDirective, SvgIconComponent],
  template: `
    <section
      id="ubicacion"
      class="bg-arena border-t border-beige py-16 sm:py-20 px-6 sm:px-8 lg:px-12"
    >
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-10 sm:mb-14">
          <p appFadeInUp  class="text-marron-suave text-xs sm:text-sm font-sans font-semibold uppercase tracking-widest mb-3">
            {{ mapData().badge }}
          </p>
          <h2 appFadeInUp class="text-3xl sm:text-4xl font-serif font-bold text-marino">
            {{ mapData().title }}
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          <div
            class="relative rounded-lg overflow-hidden border border-beige bg-gray-100 min-h-80 lg:min-h-120 aspect-4/3 lg:aspect-auto w-full"
          >
            <iframe
              appFadeInUp
              [src]="safeMapUrl()"
              title="Mapa: ubicación de Comercializadora Neymar en Magangué, Bolívar"
              width="600"
              height="480"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              class="absolute inset-0 w-full h-full block bg-orange-50 filter grayscale-20 contrast-[1.05] hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

          <div appFadeInUp class="flex flex-col gap-6">
            <div class="flex items-start gap-3">
              <app-svg-icon icon="location" size="20px" color="#F0781E" class="mt-1 shrink-0" />
              <div>
                <h3 class="font-serif font-bold text-marino mb-1">{{ mapData().placeName }}</h3>
                <p class="text-marron-claro leading-relaxed text-sm">
                  {{ contact.location }}<br />
                  {{ mapData().cityRegion }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <app-svg-icon icon="clock" size="20px" color="#F0781E" class="mt-1 shrink-0" />
              <div>
                <h3 class="font-serif font-bold text-marino mb-1">Horarios</h3>
                <ul class="text-marron-claro text-sm space-y-1">
                  @for (s of schedules; track s) {
                    <li>{{ s }}</li>
                  }
                </ul>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <app-svg-icon icon="phone" size="20px" color="#F0781E" class="mt-1 shrink-0" />
              <div class="flex flex-col gap-1 text-sm">
                <h3 class="font-serif font-bold text-marino mb-1">Contacto</h3>
                <a
                  [href]="'tel:' + contact.phonePrimary"
                  class="text-marron-claro hover:text-marino transition-colors"
                >
                  {{ contact.phoneStringPrimary }}
                </a>
                <a
                  [href]="'tel:' + contact.phoneSecondary"
                  class="text-marron-claro hover:text-marino transition-colors"
                >
                  {{ contact.phoneStringSecondary }}
                </a>
                <a
                  [href]="'mailto:' + contact.email"
                  class="text-marron-claro hover:text-marino transition-colors break-all"
                >
                  {{ contact.email }}
                </a>
              </div>
            </div>

            <a
              [href]="mapData().directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cómo llegar a Comercializadora Neymar (abre Google Maps en una pestaña nueva)"
              class="self-start inline-flex items-center justify-center gap-2 bg-naranja hover:bg-naranja-oscuro text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Cómo llegar
              <app-svg-icon icon="arrowRight" size="18px" color="white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class MapComponent {
  private sanitizer = inject(DomSanitizer);
  private landingFacade = inject(LandingFacade);
  readonly mapData = this.landingFacade.map;
  readonly safeMapUrl = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.mapData().embedUrl));
  readonly contact = APP_SHARED_INFO.contact;
  readonly schedules = APP_SHARED_INFO.schedules;
}

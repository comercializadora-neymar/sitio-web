import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { APP_SHARED_INFO } from '../../../core/config/app-info';
import { NavigationService } from '../../../core/services/navigation.service';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SvgIconComponent, RouterLink],
  template: `
    <footer
      class="bg-marino px-6 pt-16 pb-28 sm:pb-32 font-archivo text-white sm:px-10 lg:px-18 lg:pt-20"
    >
      <div class="mx-auto max-w-6xl">
        <div
          class="grid gap-8 sm:grid-cols-[1fr_1fr_auto] sm:gap-10 lg:grid-cols-[18.75rem_1fr_16.25rem_15rem] lg:gap-14"
        >
          <!-- Síguenos: en celular y tableta va después de Horarios y sin título visible -->
          <div class="order-3 lg:order-none">
            <h2
              class="mb-4.5 text-xs font-extrabold tracking-[0.17em] text-naranja-claro uppercase max-lg:sr-only"
            >
              Síguenos
            </h2>
            <ul class="flex items-center gap-3 sm:justify-end lg:justify-start">
              <li>
                <a
                  [href]="appInfo.social.instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex size-11 items-center justify-center rounded-full bg-[#C2862F] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  <app-svg-icon
                    icon="instagram"
                    viewBox="simpleIcons"
                    size="20px"
                    color="white"
                    aria-hidden="true"
                  />
                  <span class="sr-only">Instagram (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a
                  [href]="appInfo.social.facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex size-11 items-center justify-center rounded-full bg-marino-oscuro transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  <app-svg-icon
                    icon="facebook"
                    viewBox="simpleIcons"
                    size="20px"
                    color="white"
                    aria-hidden="true"
                  />
                  <span class="sr-only">Facebook (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a
                  [href]="whatsappLink"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex size-11 items-center justify-center rounded-full bg-whatsapp transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  <app-svg-icon
                    icon="whatsapp"
                    viewBox="simpleIcons"
                    size="20px"
                    color="white"
                    aria-hidden="true"
                  />
                  <span class="sr-only">WhatsApp (se abre en una pestaña nueva)</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Enlaces -->
          <nav class="hidden lg:block" aria-label="Enlaces del pie de página">
            <h2 class="mb-3 text-xs font-extrabold tracking-[0.17em] text-naranja-claro uppercase">
              Enlaces
            </h2>
            <ul class="flex flex-col gap-1 text-[0.9375rem] leading-snug">
              @for (item of footerLinks; track item.href) {
                <li>
                  <a
                    [href]="item.href"
                    (click)="scrollToSection($event, item.href)"
                    class="inline-block py-1 text-white/90 transition-colors hover:text-white hover:underline focus-visible:underline focus-visible:outline-none"
                  >
                    {{ item.title }}
                  </a>
                </li>
              }
            </ul>
          </nav>

          <!-- Contacto -->
          <div class="order-1 lg:order-none">
            <h2 class="mb-3 text-xs font-extrabold tracking-[0.17em] text-naranja-claro uppercase">
              Contacto
            </h2>
            <ul class="flex flex-col gap-1 text-[0.9375rem] leading-snug text-white/90">
              <li>
                <a
                  [href]="'tel:' + appInfo.contact.phonePrimary"
                  class="inline-block py-1 hover:text-white hover:underline"
                >
                  {{ appInfo.contact.phoneStringPrimary }}
                </a>
              </li>
              <li>
                <a
                  [href]="'tel:' + appInfo.contact.phoneSecondary"
                  class="inline-block py-1 hover:text-white hover:underline"
                >
                  {{ appInfo.contact.phoneStringSecondary }}
                </a>
              </li>
              <li>
                <a
                  [href]="'mailto:' + appInfo.contact.email"
                  class="inline-block py-1 break-words hover:text-white hover:underline"
                >
                  {{ appInfo.contact.email }}
                </a>
              </li>
              <li class="py-1">{{ appInfo.contact.location }}</li>
            </ul>
          </div>

          <!-- Horarios -->
          <div class="order-2 lg:order-none">
            <h2 class="mb-3 text-xs font-extrabold tracking-[0.17em] text-naranja-claro uppercase">
              Horarios
            </h2>
            <ul class="flex flex-col gap-1 text-[0.9375rem] leading-snug text-white/90">
              @for (schedule of appInfo.schedules; track schedule) {
                <li class="hidden py-1 lg:block">{{ schedule }}</li>
              }
              @for (schedule of appInfo.schedulesShort; track schedule) {
                <li class="py-1 lg:hidden">{{ schedule }}</li>
              }
            </ul>
          </div>
        </div>

        <!-- Banda legal -->
        <div
          class="mt-10 flex flex-col-reverse gap-2.5 border-t border-white/20 pt-5.5 text-[0.8125rem] text-white/75 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
        >
          <p class="text-xs text-white/70 lg:text-[0.8125rem] lg:text-white/75">
            © {{ currentYear }} {{ appInfo.razonSocial }} — NIT {{ appInfo.nit }}. Todos los
            derechos reservados.
          </p>
          <ul class="flex flex-wrap gap-x-1 gap-y-2 text-xs lg:gap-x-6 lg:text-[0.8125rem]">
            @for (item of appInfo.legalItems; track item.href; let first = $first) {
              <li>
                @if (!first) {
                  <span class="mr-1.5 text-white/60 lg:hidden" aria-hidden="true">·</span>
                }
                <a
                  [routerLink]="'/info/' + item.href"
                  [attr.aria-label]="item.ariaLabel"
                  class="text-white/80 transition-colors hover:text-white hover:underline"
                >
                  {{ item.title }}
                </a>
              </li>
            }
          </ul>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  private readonly navigationService = inject(NavigationService);
  private readonly whatsappService = inject(WhatsappService);

  readonly appInfo = APP_SHARED_INFO;
  readonly footerLinks = [APP_SHARED_INFO.homeItem, ...APP_SHARED_INFO.navItems];
  readonly whatsappLink = this.whatsappService.getLink();
  readonly currentYear = new Date().getFullYear();

  scrollToSection(event: Event, href: string) {
    event.preventDefault();
    this.navigationService.scrollToSection(href);
  }
}

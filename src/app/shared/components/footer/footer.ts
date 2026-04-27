import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { Brand } from '../brand/brand';
import { APP_SHARED_INFO } from '../../../core/config/app-info';
import { NavigationService } from '../../../core/services/navigation.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SvgIconComponent, Brand, RouterLink],
  template: `
    <footer class="bg-marino-medio text-crema pt-12 sm:pt-16 px-6 sm:px-8 lg:px-12 pb-8">
      <div class="max-w-6xl mx-auto mb-8">
        <!-- 4 Columnas -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-8">
          <!-- Columna 1: Marca -->
          <div class="col-span-1 sm:col-span-2">
            <app-brand [isSmall]="false"></app-brand>
            <div class="flex items-center gap-3 mt-4">
              <a
                [href]="appInfo.social.instagram"
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
                class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-naranja-oscuro hover:bg-naranja transition-colors"
              >
                <app-svg-icon icon="instagram" viewBox="simpleIcons" size="18px" color="white"></app-svg-icon>
              </a>
              <a
                [href]="appInfo.social.facebook"
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
                class="inline-flex items-center justify-center w-11 h-11 rounded-full bg-marino hover:bg-marino-oscuro transition-colors"
              >
                <app-svg-icon icon="facebook" viewBox="simpleIcons" size="20px" color="white"></app-svg-icon>
              </a>
              <a
                [href]="'https://wa.me/' + appInfo.contact.phonePrimary"
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-whatsapp hover:opacity-90 transition-opacity"
              >
                <app-svg-icon icon="whatsapp" viewBox="simpleIcons" size="18px" color="white"></app-svg-icon>
              </a>
            </div>
          </div>

          <!-- Columna 2: Enlaces -->
          <div>
            <h3 class="text-naranja text-xs font-sans font-bold uppercase tracking-widest mb-4">Enlaces</h3>
            <ul class="flex flex-col gap-2 text-sm">
              @for (item of appInfo.navItems; track item.href) {
                <li>
                  <a
                    [href]="item.href"
                    (click)="scrollToSection($event, item.href)"
                    class="text-crema/80 hover:text-crema transition-colors"
                  >
                    {{ item.title }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Columna 3: Contacto -->
          <div>
            <h3 class="text-naranja text-xs font-sans font-bold uppercase tracking-widest mb-4">Contacto</h3>
            <div class="space-y-3 text-sm text-crema/80">
              <a [href]="'tel:' + appInfo.contact.phonePrimary" class="block hover:text-crema transition-colors">
                {{ appInfo.contact.phoneStringPrimary }}
              </a>
              <a [href]="'tel:' + appInfo.contact.phoneSecondary" class="block hover:text-crema transition-colors">
                {{ appInfo.contact.phoneStringSecondary }}
              </a>
              <a [href]="'mailto:' + appInfo.contact.email" class="block hover:text-crema transition-colors">
                {{ appInfo.contact.email }}
              </a>
              <p class="text-xs">
                {{ appInfo.contact.location }}
              </p>
            </div>
          </div>

          <!-- Columna 4: Horarios -->
          <div>
            <h3 class="text-naranja text-xs font-sans font-bold uppercase tracking-widest mb-4">Horarios</h3>
            <div class="space-y-2 text-sm text-crema/80">
              @for (schedule of appInfo.schedules; track schedule) {
                <p>{{ schedule }}</p>
              }
            </div>
          </div>
        </div>

        <!-- Separador -->
        <div class="border-t border-crema/20 my-8"></div>

        <!-- Banda Legal -->
        <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-xs text-crema/70">
          <p>
            © {{ currentYear }} {{ appInfo.razonSocial }} — NIT {{ appInfo.nit }}. Todos los derechos reservados.
          </p>
          <ul class="flex flex-wrap gap-4 sm:gap-6">
            @for (item of appInfo.legalItems; track item.href) {
              <li>
                <a [routerLink]="'/info/' + item.href" class="hover:text-crema transition-colors">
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
  readonly appInfo = APP_SHARED_INFO;
  readonly currentYear = new Date().getFullYear();

  scrollToSection(event: Event, href: string) {
    event.preventDefault();
    this.navigationService.scrollToSection(href);
  }
}

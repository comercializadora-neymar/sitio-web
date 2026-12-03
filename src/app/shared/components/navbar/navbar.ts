import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Brand } from '../brand/brand';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';
import { APP_SHARED_INFO } from '../../../core/config/app-info';
import { NavigationService } from '../../../core/services/navigation.service';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:resize)': 'onResize($event)',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'closeMenu()',
  },
  imports: [Brand, SvgIconComponent, RouterLink, WhatsappButton],
  template: `
    <nav
      aria-label="Principal"
      class="relative flex items-center justify-between gap-3 rounded-full bg-white/85 py-1.5 pr-1.5 pl-3.5 font-archivo text-v-tinta shadow-[0_8px_30px_rgb(20_20_20/0.08)] backdrop-blur-xl lg:py-2 lg:pr-2 lg:pl-5.5"
    >
      <a
        routerLink="/"
        class="shrink-0 rounded-full focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-v-tinta"
      >
        <app-brand [isSmall]="true" />
      </a>

      <!-- Enlaces (escritorio) -->
      <ul class="hidden items-center gap-1 text-sm font-semibold lg:flex">
        @for (item of appInfo.navItems; track item.href) {
          <li>
            <a
              [href]="item.href"
              [attr.aria-label]="item.ariaLabel"
              (click)="scrollToSection($event, item.href)"
              [class.bg-v-rosa]="activeHref() === item.href"
              [attr.aria-current]="activeHref() === item.href ? 'location' : null"
              class="block rounded-full px-3 py-2 transition-colors hover:bg-v-rosa focus-visible:bg-v-rosa focus-visible:outline-none"
            >
              {{ item.title }}
            </a>
          </li>
        }
      </ul>

      <p class="hidden items-center gap-1.5 text-xs font-medium text-v-tinta/70 xl:flex">
        <span class="nav-dot size-2 rounded-full bg-v-naranja" aria-hidden="true"></span>
        {{ appInfo.contact.orderCutoff }}
      </p>

      <!-- El contenedor controla la visibilidad: la clase "hidden" no debe ir en el host del botón -->
      <div class="ml-auto hidden md:block lg:ml-0">
        <app-whatsapp-button variant="pill" [href]="whatsappLink" />
      </div>

      <!-- Acciones (celular y tableta) -->
      <div class="flex items-center gap-1.5 lg:hidden">
        <a
          [href]="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="flex size-10 items-center md:hidden justify-center rounded-full bg-whatsapp focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
        >
          <app-svg-icon
            icon="whatsapp"
            viewBox="simpleIcons"
            size="20px"
            color="white"
            aria-hidden="true"
          />
          <span class="sr-only"
            >{{ appInfo.contact.whatsappCta }} (se abre en una pestaña nueva)</span
          >
        </a>
        <button
          type="button"
          (click)="toggleMenu()"
          class="flex size-10 items-center justify-center rounded-full bg-v-tinta focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-naranja"
          [attr.aria-expanded]="isOpen()"
          aria-controls="menu-movil"
          [attr.aria-label]="isOpen() ? 'Cerrar menú' : 'Abrir menú'"
        >
          <app-svg-icon
            [icon]="isOpen() ? 'close' : 'menu'"
            size="22px"
            color="white"
            aria-hidden="true"
          />
        </button>
      </div>

      <!-- Menú (celular y tableta) -->
      <div
        id="menu-movil"
        class="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-3xl bg-white p-3 shadow-[0_20px_50px_rgb(20_20_20/0.15)] transition duration-200 ease-out motion-reduce:transition-none lg:hidden"
        [class.visible]="isOpen()"
        [class.opacity-100]="isOpen()"
        [class.translate-y-0]="isOpen()"
        [class.invisible]="!isOpen()"
        [class.opacity-0]="!isOpen()"
        [class.-translate-y-2]="!isOpen()"
      >
        <ul class="flex flex-col">
          @for (item of appInfo.navItems; track item.href) {
            <li>
              <a
                [href]="item.href"
                [attr.aria-label]="item.ariaLabel"
                (click)="scrollToSection($event, item.href); closeMenu()"
                [class.bg-v-rosa]="activeHref() === item.href"
                [attr.aria-current]="activeHref() === item.href ? 'location' : null"
                class="block rounded-2xl px-4 py-3 text-lg font-bold transition-colors hover:bg-v-rosa focus-visible:bg-v-rosa focus-visible:outline-none"
              >
                {{ item.title }}
              </a>
            </li>
          }
        </ul>
        <p class="mt-2 flex items-center gap-2 px-4 py-2 text-sm font-medium text-v-tinta/70">
          <span class="nav-dot size-2 rounded-full bg-v-naranja" aria-hidden="true"></span>
          {{ appInfo.contact.orderCutoff }}
        </p>
      </div>
    </nav>
  `,
})
export class Navbar {
  private readonly navigationService = inject(NavigationService);
  private readonly whatsappService = inject(WhatsappService);

  readonly appInfo = APP_SHARED_INFO;
  readonly whatsappLink = this.whatsappService.getLink();
  readonly isOpen = signal(false);
  /** Sección visible (p. ej. '#productos'): su enlace lleva la pastilla rosada. */
  readonly activeHref = signal<string | null>(null);

  private readonly document = inject(DOCUMENT);
  private scrollQueued = false;

  /** Actualiza la sección activa una vez por cuadro mientras se hace scroll. */
  onScroll() {
    if (this.scrollQueued) {
      return;
    }
    this.scrollQueued = true;
    requestAnimationFrame(() => {
      this.scrollQueued = false;
      this.activeHref.set(this.visibleSection());
    });
  }

  /** La sección que cruza la línea del 35 % de la pantalla, o `null` (hero, secciones fuera del menú). */
  private visibleSection(): string | null {
    const line = (this.document.defaultView?.innerHeight ?? 0) * 0.35;
    for (const item of this.appInfo.navItems) {
      const rect = this.document.getElementById(item.href.slice(1))?.getBoundingClientRect();
      if (rect && rect.top <= line && rect.bottom > line) {
        return item.href;
      }
    }
    return null;
  }

  onResize(event: UIEvent) {
    const width = (event.target as Window).innerWidth;
    if (width >= 1024 && this.isOpen()) {
      this.closeMenu();
    }
  }

  toggleMenu() {
    this.isOpen.update((v) => !v);
  }

  closeMenu() {
    this.isOpen.set(false);
  }

  scrollToSection(event: Event, href: string) {
    event.preventDefault();
    this.navigationService.scrollToSection(href);
  }
}

import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { Brand } from '../brand/brand';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { RouterLink } from '@angular/router';
import { APP_SHARED_INFO } from '../../../core/config/app-info';
import { NavigationService } from '../../../core/services/navigation.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:resize)': 'onResize($event)',
  },
  imports: [Brand, SvgIconComponent, RouterLink],
  template: `
    <nav class="h-20 w-full  bg-crema text-marino shadow-sm transition-all">
    <div class="max-w-6xl mx-auto flex items-center justify-between h-full not-xl:px-4"> 
    <!-- Logo -->
      <a routerLink="/" class="z-30 shrink-0">
        <app-brand [isSmall]="true"></app-brand>
      </a>

      <!-- Desktop Nav -->
      <ul class="hidden md:flex items-center gap-8 text-sm font-sans font-semibold">
        @for (item of appInfo.navItems; track item.href) {
          <li>
            <a
              [href]="item.href"
              (click)="scrollToSection($event, item.href)"
              class="text-marino hover:text-naranja transition-colors"
            >
              {{ item.title }}
            </a>
          </li>
        }
      </ul>

      <!-- Desktop Help Button -->
      <a
        href="#faq"
        class="hidden md:inline-block bg-naranja hover:bg-naranja-oscuro text-white font-sans font-semibold py-2.5 px-6 rounded-full transition-colors text-sm"
      >
        {{ appInfo.helpButton.title }}
      </a>

      <!-- Mobile Menu Button -->
      <button
        (click)="toggleMenu()"
        type="button"
        class="inline-block md:hidden relative z-50 p-2 active:scale-90 transition border-none bg-transparent"
        [attr.aria-expanded]="isOpen()"
        aria-label="Menu"
      >
        @if (!isOpen()) {
          <app-svg-icon icon="menu" size="28px" [color]="'#1E3A7B'"></app-svg-icon>
        } @else {
          <app-svg-icon icon="close" size="28px" [color]="'#1E3A7B'"></app-svg-icon>
        }
      </button>

      <!-- Mobile Menu -->
      <div
        [class.translate-y-0]="isOpen()"
        [class.opacity-100]="isOpen()"
        [class.pointer-events-auto]="isOpen()"
        [class.visible]="isOpen()"
        [class.opacity-0]="!isOpen()"
        [class.-translate-y-4]="!isOpen()"
        [class.pointer-events-none]="!isOpen()"
        [class.invisible]="!isOpen()"
        class="absolute top-20 left-0 w-full bg-crema border-b border-beige p-6 md:hidden shadow-lg transition-all duration-300 ease-in-out z-40"
      >
        <ul class="flex flex-col space-y-3 mb-6">
          @for (item of appInfo.navItems; track item.href) {
            <li>
              <a
                (click)="scrollToSection($event, item.href); closeMenu()"
                [href]="item.href"
                class="block py-2 text-marino hover:text-naranja transition-colors text-sm font-sans font-semibold"
              >
                {{ item.title }}
              </a>
            </li>
          }
        </ul>
        <a
          href="#faq"
          (click)="closeMenu()"
          class="block w-full bg-naranja hover:bg-naranja-oscuro text-white py-3 px-4 rounded text-center font-sans font-semibold transition-colors text-sm"
        >
          {{ appInfo.helpButton.title }}
        </a>
      </div>
    </div>
    </nav>
  `,
})
export class Navbar {
  private readonly navigationService = inject(NavigationService);
  readonly appInfo = APP_SHARED_INFO;
  isOpen = signal(false);

  onResize(event: UIEvent) {
    const width = (event.target as Window).innerWidth;
    if (width >= 768 && this.isOpen()) {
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

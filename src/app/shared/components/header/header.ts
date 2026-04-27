import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Navbar, SvgIconComponent],
  template: `
    <header id="inicio" class="relative z-50 w-full">
      <!-- Top Banner -->
      <div  class="bg-marino py-3 px-6 sm:px-8 lg:px-12 hidden sm:block">
        <div class="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 text-xs sm:text-sm text-crema">
          <!-- Left: Contact Info -->
          <div class="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6">
            <a
              [href]="'mailto:' + appInfo.contact.email"
              class="flex items-center gap-2 hover:text-naranja transition-colors"
            >
              <app-svg-icon icon="email" size="14px"></app-svg-icon>
              <span class="font-medium hidden sm:inline">{{ appInfo.contact.email }}</span>
            </a>
            <a
              [href]="'tel:' + appInfo.contact.phonePrimary"
              class="flex items-center gap-2 hover:text-naranja transition-colors"
            >
              <app-svg-icon icon="phone" size="14px"></app-svg-icon>
              <span class="font-medium">{{ appInfo.contact.phoneStringPrimary }}</span>
            </a>
          </div>

          <!-- Right: Social Links -->
          <div class="flex items-center gap-4">
            <span class="hidden lg:inline-block text-[10px] uppercase tracking-wider font-bold">Síguenos:</span>
            <div class="flex items-center gap-3">
              <a [href]="appInfo.social.instagram" target="_blank" rel="noopener" class="hover:text-naranja transition-colors p-1">
                <app-svg-icon icon="instagram" viewBox="simpleIcons" size="16px"></app-svg-icon>
              </a>
              <a [href]="appInfo.social.facebook" target="_blank" rel="noopener" class="hover:text-naranja transition-colors p-1">
                <app-svg-icon icon="facebook" viewBox="simpleIcons" size="16px"></app-svg-icon>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Navbar -->
      <app-navbar></app-navbar>
    </header>
  `,
})
export class Header {
  readonly appInfo = APP_SHARED_INFO;
}

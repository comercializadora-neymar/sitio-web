import { ChangeDetectionStrategy, Component, inject, signal, effect, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SvgIconComponent } from '../../icons/svg-icon.component';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-floating-whatsapp',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SvgIconComponent],
  template: `
    @if (isVisible()) {
      <a
        [href]="whatsappLink()"
        target="_blank"
        class="group fixed bottom-6 right-6 z-40 flex items-center h-16 w-16 justify-center bg-whatsapp text-white rounded-full shadow-lg hover:shadow-xl hover:opacity-90 transition-all duration-300 p-4"
        aria-label="Contactar por WhatsApp"
      >
        <app-svg-icon
          icon="whatsapp"
          ariaLabel="whatsapp icono"
          viewBox="simpleIcons"
          size="32px"
          color="white"
          class="fill-current"
        ></app-svg-icon>
      </a>
    }
  `,
})
export class FloatingWhatsapp {
  private readonly whatsappService = inject(WhatsappService);
  private readonly platformId = inject(PLATFORM_ID);
  protected isVisible = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      effect(() => {
        const handleScroll = () => {
          const footer = document.querySelector('app-footer');
          if (!footer || window.innerWidth > 1400) {
            this.isVisible.set(true);
            return;
          }

          const footerRect = footer.getBoundingClientRect();
          const isFooterVisible = footerRect.top < window.innerHeight;
          this.isVisible.set(!isFooterVisible && window.scrollY > 1500);
        };



        window.addEventListener('scroll', handleScroll);
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      });
    }
  }

  whatsappLink(): string {
    return this.whatsappService.getLink();
  }
}

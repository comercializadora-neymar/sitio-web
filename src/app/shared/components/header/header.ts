import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';

/** Navegación flotante en píldora, fija sobre el contenido en todas las páginas. */
@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Navbar],
  template: `
    <header
      id="inicio"
      class="pointer-events-none fixed inset-x-0 top-0 z-50 px-3.5 pt-4 md:px-6 md:pt-6"
    >
      <app-navbar class="pointer-events-auto mx-auto block max-w-[65rem]" />
    </header>
  `,
})
export class Header {}

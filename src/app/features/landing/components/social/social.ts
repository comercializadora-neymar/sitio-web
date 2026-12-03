import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LandingFacade } from '../../data-access/landing.facade';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

type Network = 'instagram' | 'facebook';

/** "Síguenos en redes": cuentas de Instagram y Facebook y 6 fotos que llevan a cada perfil. */
@Component({
  selector: 'app-social',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, SvgIconComponent],
  host: { class: 'block' },
  template: `
    @let data = social();
    <section
      class="bg-v-crema px-5 pt-16 pb-18 font-archivo text-v-tinta sm:px-10 lg:px-18 lg:pt-30 lg:pb-25"
      aria-labelledby="redes-titulo"
    >
      <div class="mx-auto flex max-w-324 flex-col gap-5 lg:gap-7">
        <h2
          id="redes-titulo"
          class="text-[2.5rem] leading-[0.95] font-black tracking-[-0.035em] lg:text-7xl"
        >
          {{ data.title }}
        </h2>

        <ul class="flex flex-wrap gap-3">
          @for (account of data.accounts; track account.network) {
            <li>
              <a
                [href]="account.url"
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-11 overflow-hidden rounded-[10px] border-[1.5px] border-v-tinta transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span
                  class="flex w-11 items-center justify-center"
                  [class]="account.iconBox"
                  aria-hidden="true"
                >
                  <app-svg-icon
                    [icon]="account.network"
                    viewBox="simpleIcons"
                    size="20px"
                    [color]="account.iconColor"
                  />
                </span>
                <span class="flex items-center bg-white px-4 text-[0.9375rem] font-bold">
                  {{ account.handle }}
                  <span class="sr-only"> en {{ account.name }} (se abre en una pestaña nueva)</span>
                </span>
              </a>
            </li>
          }
        </ul>

        <ul class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          @for (post of data.posts; track post.image) {
            <li>
              <a
                [href]="profileUrl(post.network)"
                target="_blank"
                rel="noopener noreferrer"
                class="group relative block aspect-[206/210] overflow-hidden rounded-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-v-tinta"
              >
                <img
                  [ngSrc]="post.image"
                  ngSrcset="400w, 800w"
                  sizes="(min-width: 1024px) 206px, (min-width: 768px) 33vw, 50vw"
                  [alt]="post.alt"
                  fill
                  class="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  class="absolute top-3 left-3 flex size-7.5 items-center justify-center rounded-full bg-white/90"
                  aria-hidden="true"
                >
                  <app-svg-icon
                    [icon]="post.network"
                    viewBox="simpleIcons"
                    size="15px"
                    color="#141414"
                  />
                </span>
                <span class="sr-only">
                  · Ver en {{ networkName(post.network) }} (se abre en una pestaña nueva)</span
                >
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Social {
  protected readonly social = inject(LandingFacade).social;

  protected profileUrl(network: Network): string {
    return this.social().accounts.find((a) => a.network === network)?.url ?? '';
  }

  protected networkName(network: Network): string {
    return this.social().accounts.find((a) => a.network === network)?.name ?? network;
  }
}

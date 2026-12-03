import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavigationService } from '../../../core/services/navigation.service';
import { vi } from 'vitest';

import { Navbar } from './navbar';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call NavigationService.scrollToSection when calling scrollToSection', () => {
    const navigationService = TestBed.inject(NavigationService);
    const spy = vi.spyOn(navigationService, 'scrollToSection');
    const mockEvent = new Event('click', { cancelable: true });
    const href = '#home';

    component.scrollToSection(mockEvent, href);

    expect(spy).toHaveBeenCalledWith(href);
    expect(mockEvent.defaultPrevented).toBe(true);
  });
  it('should toggle the mobile menu and expose its state', async () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button[aria-controls="menu-movil"]',
    ) as HTMLButtonElement;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Cerrar menú');
  });

  it('should close the menu with Escape', async () => {
    component.toggleMenu();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(component.isOpen()).toBe(false);
  });

  it('should show the order cutoff and the WhatsApp call to action', async () => {
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain(APP_SHARED_INFO.contact.orderCutoff);
    expect(text).toContain('Pide por WhatsApp');
  });

  it('should mark the link of the visible section', () => {
    const section = document.createElement('section');
    section.id = 'productos';
    section.getBoundingClientRect = () => ({ top: 0, bottom: 2000 }) as DOMRect;
    document.body.appendChild(section);
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 0;
    });

    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    const active = (fixture.nativeElement as HTMLElement).querySelector('a[aria-current="location"]');
    expect(active?.getAttribute('href')).toBe('#productos');
    section.remove();
  });
});

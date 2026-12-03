import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhatsappButton } from './whatsapp-button';

describe('WhatsappButton', () => {
  let fixture: ComponentFixture<WhatsappButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [WhatsappButton] }).compileComponents();
    fixture = TestBed.createComponent(WhatsappButton);
    fixture.componentRef.setInput('href', 'https://wa.me/+573148058632?text=Hola');
  });

  it('should render a safe external link to WhatsApp', async () => {
    await fixture.whenStable();
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('https://wa.me/+573148058632?text=Hola');
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
  });

  it('should use the default label and announce the new tab', async () => {
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Pide por WhatsApp');
    expect(text).toContain('se abre WhatsApp');
  });

  it('should render a custom label', async () => {
    fixture.componentRef.setInput('label', 'Pedir');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Pedir');
  });

  it('should be rounded as a pill in the pill variant', async () => {
    fixture.componentRef.setInput('variant', 'pill');
    await fixture.whenStable();
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.classList).toContain('rounded-full');
    expect(link.classList).toContain('bg-marino');
  });
});

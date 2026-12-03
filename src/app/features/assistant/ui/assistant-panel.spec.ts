import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssistantPanel } from './assistant-panel';

describe('AssistantPanel', () => {
  let fixture: ComponentFixture<AssistantPanel>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AssistantPanel] }).compileComponents();
    fixture = TestBed.createComponent(AssistantPanel);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  const bubbles = () =>
    Array.from(element.querySelectorAll('[role="log"] p')).map((p) => p.textContent?.trim());

  it('should be a labelled dialog with the greeting and the quick suggestions', () => {
    expect(element.getAttribute('role')).toBe('dialog');
    expect(element.querySelector('#asistente-titulo')?.textContent).toContain(
      'Asistente C. Neymar',
    );
    const suggestions = Array.from(
      element.querySelectorAll('[aria-label="Preguntas sugeridas"] button'),
    );
    expect(suggestions.map((b) => b.textContent?.trim())).toEqual([
      'Precios de hoy',
      'Métodos de pago',
      'Envíos',
      'Horarios',
      'Devoluciones',
    ]);
  });

  it('should answer a suggestion', () => {
    (
      element.querySelector('[aria-label="Preguntas sugeridas"] button') as HTMLButtonElement
    ).click();
    fixture.detectChanges();
    expect(bubbles().some((text) => text?.includes('Precios de hoy'))).toBe(true);
    expect(bubbles().some((text) => text?.includes('Precio por kilo desde'))).toBe(true);
  });

  it('should send the typed question and clear the box', () => {
    const input = element.querySelector('input') as HTMLInputElement;
    input.value = '¿Tienen róbalo hoy?';
    input.dispatchEvent(new Event('input'));
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(bubbles().some((text) => text?.includes('No tengo esa información'))).toBe(true);
    expect(input.value).toBe('');
    const handoff = element.querySelector('[role="log"] a')?.getAttribute('href') ?? '';
    expect(handoff).toContain('https://wa.me/');
  });

  it('should emit closed from the close button', () => {
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    (
      element.querySelector('button[aria-label="Cerrar el asistente"]') as HTMLButtonElement
    ).click();
    expect(closed).toBe(true);
  });
});

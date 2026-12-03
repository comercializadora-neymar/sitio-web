import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Assistant } from './assistant';
import { AssistantFacade } from './data-access/assistant.facade';

describe('Assistant', () => {
  let fixture: ComponentFixture<Assistant>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Assistant] }).compileComponents();
    fixture = TestBed.createComponent(Assistant);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  const launcher = () =>
    element.querySelector<HTMLButtonElement>('button[aria-controls="asistente-panel"]')!;

  it('should show a closed launcher with the "¿Dudas? Pregúntame" bubble', () => {
    expect(launcher().getAttribute('aria-expanded')).toBe('false');
    expect(element.textContent).toContain('¿Dudas? Pregúntame');
  });

  it('should open the panel and close it with Escape', async () => {
    launcher().click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(element.querySelector('app-assistant-panel')).toBeTruthy();
    expect(launcher().getAttribute('aria-expanded')).toBe('true');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(TestBed.inject(AssistantFacade).open()).toBe(false);
    expect(element.querySelector('app-assistant-panel')).toBeNull();
  });
});

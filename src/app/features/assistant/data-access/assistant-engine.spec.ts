import { advisorReturn, answer, normalize } from './assistant-engine';
import { FALLBACK, UNKNOWN_AVAILABILITY } from './assistant-knowledge';

/** Miércoles 10 a. m. en Bogotá (dentro del horario). */
const OPEN = new Date('2026-12-02T15:00:00Z');

describe('assistant engine', () => {
  it('should normalize accents, case and punctuation', () => {
    expect(normalize('¿Envían a CARTAGENA?')).toBe('envian a cartagena');
  });

  it.each([
    ['Precios de hoy', 'Precio por kilo desde'],
    ['Métodos de pago', 'transferencia'],
    ['Envíos', 'cadena de frío'],
    ['Horarios', 'lunes a sábado de 7:00 a. m. a 5:00 p. m.'],
    ['Devoluciones', 'devoluciones'],
    ['¿Las cavas se devuelven?', 'reutilizables'],
    ['¿Cómo se calcula el total?', 'gastos operativos'],
    ['¿En subienda baja el precio?', 'subienda'],
  ])('should answer "%s"', (question, expected) => {
    expect(answer(question, OPEN).text).toContain(expected);
  });

  it('should answer "¿a dónde envían?" with shipping, not with the address', () => {
    expect(answer('¿a dónde envían?', OPEN).text).toContain('Enviamos');
  });

  it('should show the prices per size of a product, without confirming the price of the day', () => {
    const reply = answer('¿Cuánto vale el bagre?', OPEN);
    expect(reply.text).toContain('Grande (+7 kg): $24.000/kg');
    expect(reply.text).toContain('el asesor te confirma el precio del día');
    expect(reply.handoff).toBeTruthy();
  });

  it('should list both mojarras when the kind is not said, and map "tilapia" to mojarra roja', () => {
    const both = answer('precio de la mojarra', OPEN).text;
    expect(both).toContain('Mojarra roja');
    expect(both).toContain('Mojarra negra');
    expect(answer('¿tienen tilapia?', OPEN).text).toContain('Sí manejamos Mojarra roja');
  });

  it('should never confirm availability of products that are not in the catalog', () => {
    const reply = answer('¿Tienen róbalo hoy?', OPEN);
    expect(reply.text).toBe(UNKNOWN_AVAILABILITY);
    expect(reply.handoff?.message).toContain('¿Tienen róbalo hoy?');
  });

  it('should hand off unknown questions to WhatsApp with the question already written', () => {
    const reply = answer('¿Cuál es la capital de Francia?', OPEN);
    expect(reply.text).toBe(FALLBACK);
    expect(reply.handoff?.label).toBe('Hablar con un asesor');
    expect(reply.handoff?.message).toBe(
      'Hola, tengo una pregunta: ¿Cuál es la capital de Francia?',
    );
  });

  it('should offer to order the product when the user wants to order it', () => {
    expect(answer('quiero pedir 5 kilos de bocachico', OPEN).handoff?.label).toBe(
      'Pedir Bocachico',
    );
  });

  it('should warn when the advisor is out of office', () => {
    const saturdayNight = new Date('2026-12-06T01:00:00Z');
    expect(answer('quiero hacer un pedido', saturdayNight).text).toContain(
      'fuera de horario: el asesor te responde mañana desde las 9 a. m.',
    );
    expect(answer('Horarios', saturdayNight).text).not.toContain('fuera de horario');
  });

  it.each([
    ['2026-12-02T15:00:00Z', null],
    ['2026-12-02T10:00:00Z', 'hoy desde las 7 a. m.'],
    ['2026-12-02T23:00:00Z', 'mañana desde las 7 a. m.'],
    ['2026-12-06T13:00:00Z', 'hoy desde las 9 a. m.'],
    ['2026-12-06T18:00:00Z', 'mañana desde las 7 a. m.'],
  ])('should compute when the advisor is back at %s', (iso, expected) => {
    expect(advisorReturn(new Date(iso))).toBe(expected);
  });
});

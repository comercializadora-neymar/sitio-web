import { TestBed } from '@angular/core/testing';
import { AssistantFacade } from './assistant.facade';
import { GREETING } from './assistant-knowledge';

describe('AssistantFacade', () => {
  let facade: AssistantFacade;

  beforeEach(() => {
    facade = TestBed.inject(AssistantFacade);
  });

  it('should start closed, with the greeting and the orange dot', () => {
    expect(facade.open()).toBe(false);
    expect(facade.seen()).toBe(false);
    expect(facade.messages()[0].text).toBe(GREETING);
  });

  it('should turn the dot off the first time it opens', () => {
    facade.toggle();
    expect(facade.open()).toBe(true);
    facade.toggle();
    expect(facade.seen()).toBe(true);
  });

  it('should add the question and the answer, and ignore empty questions', () => {
    facade.ask('   ');
    expect(facade.messages().length).toBe(1);

    facade.ask('Horarios');
    const [, question, reply] = facade.messages();
    expect(question).toMatchObject({ from: 'user', text: 'Horarios' });
    expect(reply.from).toBe('bot');
    expect(facade.lastBotId()).toBe(reply.id);
  });
});

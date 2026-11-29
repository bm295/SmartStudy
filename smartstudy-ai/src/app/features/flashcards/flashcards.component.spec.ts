import { TestBed } from '@angular/core/testing';
import { LearnerModelService } from '../../core/services/learner-model.service';
import { FlashcardsComponent } from './flashcards.component';

describe('FlashcardsComponent', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('keeps feedback stable and selects an easier question in the weak topic after a mistake', async () => {
    const fixture = TestBed.createComponent(FlashcardsComponent);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const first = component.currentQuestion()!;
    const element = fixture.nativeElement as HTMLElement;
    const answers = element.querySelectorAll<HTMLButtonElement>('div[role="group"] button');
    answers[1].click();
    await fixture.whenStable();
    expect(component.currentQuestion()).toBe(first);
    expect(element.querySelector('[role="status"]')?.textContent).toContain(first.explanation);
    expect(element.querySelector('[role="status"]')?.textContent).toContain('Not quite.');
    expect(answers[0].disabled).toBe(true);
    component.chooseAnswer(0);
    expect(TestBed.inject(LearnerModelService).profile().attempts.length).toBe(1);
    (element.querySelector('section > button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(component.currentQuestion()?.topic).toBe(first.topic);
    expect(component.currentQuestion()?.difficulty).toBe(1);
    expect(component.currentQuestion()?.id).not.toBe(first.id);
    expect(element.querySelector('[role="status"]')).toBeNull();
  });

  it('uses existing mastery when starting a session', () => {
    const learner = TestBed.inject(LearnerModelService);
    learner.recordAnswer({ questionId: 'prior', topic: 'HTTP authentication', difficulty: 1, correct: false });
    const component = TestBed.createComponent(FlashcardsComponent).componentInstance;
    expect(component.currentQuestion()?.topic).toBe('HTTP authentication');
    expect(component.currentQuestion()?.difficulty).toBe(1);
  });

  it('moves to another topic after success and rejects invalid answers or premature navigation', () => {
    const component = TestBed.createComponent(FlashcardsComponent).componentInstance;
    const first = component.currentQuestion()!;
    component.nextQuestion();
    for (const invalid of [-1, 99, NaN, 0.5]) component.chooseAnswer(invalid);
    expect(component.currentIndex()).toBe(0);
    expect(TestBed.inject(LearnerModelService).profile().attempts).toHaveLength(0);
    component.chooseAnswer(first.correctIndex);
    component.nextQuestion();
    expect(component.currentQuestion()?.topic).not.toBe(first.topic);
  });

  it('finishes without repeats and restarts while retaining learning history', async () => {
    const fixture = TestBed.createComponent(FlashcardsComponent);
    const component = fixture.componentInstance;
    const seen = new Set<string>();
    for (let i = 0; i < component.questions.length; i++) {
      const question = component.currentQuestion()!;
      expect(question).not.toBeNull();
      expect(seen.has(question.id)).toBe(false);
      seen.add(question.id);
      component.chooseAnswer(question.correctIndex);
      component.nextQuestion();
    }
    await fixture.whenStable();
    expect(component.currentQuestion()).toBeNull();
    expect(component.correctCount()).toBe(component.questions.length);
    expect(fixture.nativeElement.textContent).toContain('Session complete');
    component.nextQuestion();
    expect(component.currentIndex()).toBe(component.questions.length);
    component.restart();
    expect(component.currentQuestion()).not.toBeNull();
    expect(component.currentIndex()).toBe(0);
    expect(component.correctCount()).toBe(0);
    expect(component.selectedIndex()).toBeNull();
    expect(TestBed.inject(LearnerModelService).profile().attempts).toHaveLength(component.questions.length);
  });
});

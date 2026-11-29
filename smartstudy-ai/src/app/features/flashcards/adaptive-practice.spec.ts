import type { Difficulty, LearnerProfile, LearningAttempt } from '../../core/models/learner.models';
import { selectPracticeQuestion } from './adaptive-practice';
import type { PracticeQuestion } from './practice-questions';

const fresh: LearnerProfile = { topics: [], attempts: [] };

function question(id: string, difficulty: Difficulty, topic = 'Calculus'): PracticeQuestion {
  return { id, difficulty, topic, question: id, options: ['A', 'B'], correctIndex: 0, explanation: 'A' };
}

function answer(card: PracticeQuestion, answeredAt: string): LearningAttempt {
  return { questionId: card.id, topic: card.topic, difficulty: card.difficulty, correct: true, answeredAt };
}

describe('selectPracticeQuestion', () => {
  const easy = question('easy', 1);
  const medium = question('medium', 2);
  const hard = question('hard', 3);
  const bank = [easy, medium, hard];
  const noneSeen = new Set<string>();

  it('starts at medium and preserves bank order for equally suitable questions', () => {
    const other = question('http', 2, 'HTTP authentication');
    expect(selectPracticeQuestion([hard, medium, other], fresh, noneSeen)).toBe(medium);
    expect(selectPracticeQuestion([other, medium], fresh, noneSeen)).toBe(other);
  });

  it.each([[40, easy], [41, medium], [69, medium], [70, hard]] as const)(
    'matches the difficulty at %i percent mastery',
    (mastery, expected) => {
      const profile = { attempts: [], topics: [{ topic: easy.topic, mastery, attempts: 10, correct: 5 }] };
      expect(selectPracticeQuestion(bank, profile, noneSeen)).toBe(expected);
    },
  );

  it('works on a weak topic before exploring and explores when mastery is tied', () => {
    const other = question('http', 2, 'HTTP authentication');
    const topic = { topic: easy.topic, mastery: 30, attempts: 3, correct: 1 };
    expect(selectPracticeQuestion([other, easy], { ...fresh, topics: [topic] }, noneSeen)).toBe(easy);
    expect(selectPracticeQuestion([medium, other], {
      ...fresh, topics: [{ ...topic, mastery: 50 }],
    }, noneSeen)).toBe(other);
  });

  it('prefers unseen questions and then the least recently answered within the same difficulty', () => {
    const a = question('a', 2);
    const b = question('b', 2);
    const c = question('c', 2);
    const profile = { ...fresh, attempts: [
      answer(a, '2026-01-03T00:00:00Z'), answer(b, '2026-01-02T00:00:00Z'), answer(a, '2026-01-01T00:00:00Z'),
    ] };
    expect(selectPracticeQuestion([a, b, c], profile, noneSeen)).toBe(c);
    expect(selectPracticeQuestion([a, b, c], profile, new Set([c.id]))).toBe(b);
  });

  it('uses the closest remaining difficulty and moves on once the topic is exhausted', () => {
    const other = question('http', 2, 'HTTP authentication');
    const cards = [other, ...bank];
    const profile = { ...fresh, topics: [{ topic: easy.topic, mastery: 20, attempts: 2, correct: 0 }] };
    expect(selectPracticeQuestion(cards, profile, new Set([easy.id]))).toBe(medium);
    expect(selectPracticeQuestion(cards, profile, new Set(bank.map(card => card.id)))).toBe(other);
    expect(selectPracticeQuestion(cards, profile, new Set(cards.map(card => card.id)))).toBeNull();
    expect(selectPracticeQuestion([], profile, noneSeen)).toBeNull();
  });
});

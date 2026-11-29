import { assessTopics } from './assessment.service';
import { LearningAttempt } from '../models/learner.models';

describe('assessTopics', () => {
  const attempt: LearningAttempt = { questionId: 'q1', topic: 'Math', difficulty: 2, correct: true, answeredAt: '2026-01-01T00:00:00Z' };
  it('returns no estimates without evidence', () => expect(assessTopics([])).toEqual([]));
  it('raises and lowers mastery with evidence', () => {
    expect(assessTopics([attempt])[0].mastery).toBe(75);
    expect(assessTopics([attempt, { ...attempt, correct: false }])[0].mastery).toBe(50);
  });
  it('weights difficulty and isolates topics', () => {
    const rows = assessTopics([{ ...attempt, difficulty: 3 }, { ...attempt, topic: 'HTTP', difficulty: 1, correct: false }]);
    expect(rows.map(r => [r.topic, r.mastery])).toEqual([['HTTP', 20], ['Math', 80]]);
  });
});

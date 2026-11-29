import { TestBed } from '@angular/core/testing';
import { AuthStateService } from '../auth/auth-state.service';
import { LearnerModelService } from './learner-model.service';

describe('LearnerModelService', () => {
  const answer = { questionId: 'q1', topic: 'Calculus', difficulty: 2 as const, correct: true };
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('persists answers and restores mastery in a new service instance', () => {
    TestBed.inject(LearnerModelService).recordAnswer(answer);
    TestBed.resetTestingModule();
    const restored = TestBed.inject(LearnerModelService).profile();
    expect(restored.attempts).toHaveLength(1);
    expect(restored.attempts[0]).toMatchObject(answer);
    expect(restored.topics[0].mastery).toBe(75);
  });

  it('isolates histories when switching users', () => {
    const learner = TestBed.inject(LearnerModelService);
    const auth = TestBed.inject(AuthStateService);
    learner.recordAnswer(answer);
    auth.login({ token: 'token', user: { id: 'student', email: 'a@b.test', name: 'A', role: 'student' } });
    expect(learner.profile().attempts).toHaveLength(0);
    learner.recordAnswer({ ...answer, correct: false });
    expect(learner.profile().topics[0].mastery).toBe(25);
    auth.logout();
    expect(learner.profile().topics[0].mastery).toBe(75);
  });

  it('ignores malformed stored data and keeps the session usable when storage fails', () => {
    localStorage.setItem('smartstudy.learner.v1.guest', JSON.stringify([{ ...answer, answeredAt: 'invalid' }, null]));
    const learner = TestBed.inject(LearnerModelService);
    expect(learner.profile().attempts).toHaveLength(0);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage unavailable'); });
    try {
      learner.recordAnswer(answer);
      expect(learner.profile().attempts).toHaveLength(1);
    } finally {
      vi.restoreAllMocks();
    }
  });
});

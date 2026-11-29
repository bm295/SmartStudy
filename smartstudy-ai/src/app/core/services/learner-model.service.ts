import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthStateService } from '../auth/auth-state.service';
import { LearningAttempt, LearnerProfile } from '../models/learner.models';
import { assessTopics } from './assessment.service';

function validAttempt(value: unknown): value is LearningAttempt {
  if (!value || typeof value !== 'object') return false;
  const a = value as Partial<LearningAttempt>;
  return typeof a.questionId === 'string' && typeof a.topic === 'string' &&
    [1, 2, 3].includes(a.difficulty ?? 0) && typeof a.correct === 'boolean' &&
    typeof a.answeredAt === 'string' && Number.isFinite(Date.parse(a.answeredAt));
}

@Injectable({ providedIn: 'root' })
export class LearnerModelService {
  private readonly auth = inject(AuthStateService);
  private readonly cache = signal<Record<string, readonly LearningAttempt[]>>({});
  private readonly key = computed(() => 'smartstudy.learner.v1.' + encodeURIComponent(this.auth.user()?.id ?? 'guest'));
  readonly profile = computed<LearnerProfile>(() => {
    const key = this.key();
    const attempts = this.cache()[key] ?? this.load(key);
    return { attempts, topics: assessTopics(attempts) };
  });

  recordAnswer(answer: Omit<LearningAttempt, 'answeredAt'>): void {
    const attempt = { ...answer, answeredAt: new Date().toISOString() };
    if (!validAttempt(attempt)) return;
    const key = this.key();
    const attempts = [...this.profile().attempts, attempt];
    this.cache.update(cache => ({ ...cache, [key]: attempts }));
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, JSON.stringify(attempts));
    } catch { /* Keep current session usable when browser storage is unavailable. */ }
  }

  private load(key: string): LearningAttempt[] {
    try {
      if (typeof localStorage === 'undefined') return [];
      const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      return Array.isArray(data) ? data.filter(validAttempt) : [];
    } catch { return []; }
  }
}

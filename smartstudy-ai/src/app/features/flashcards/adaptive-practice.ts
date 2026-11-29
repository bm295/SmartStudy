import type { Difficulty, LearnerProfile } from '../../core/models/learner.models';
import type { PracticeQuestion } from './practice-questions';

function targetDifficulty(mastery: number): Difficulty {
  if (mastery <= 40) return 1;
  if (mastery >= 70) return 3;
  return 2;
}

export function selectPracticeQuestion(
  bank: readonly PracticeQuestion[],
  profile: LearnerProfile,
  seenIds: ReadonlySet<string>,
): PracticeQuestion | null {
  const topics = new Map(profile.topics.map(topic => [topic.topic, topic]));
  const lastAnswered = new Map<string, number>();
  for (const attempt of profile.attempts) {
    const previous = lastAnswered.get(attempt.questionId) ?? Number.MIN_SAFE_INTEGER;
    lastAnswered.set(attempt.questionId, Math.max(previous, Date.parse(attempt.answeredAt)));
  }

  const candidates = bank.filter(question => !seenIds.has(question.id)).map(question => {
    const topic = topics.get(question.topic);
    const mastery = topic?.mastery ?? 50;
    return {
      question,
      mastery,
      attempts: topic?.attempts ?? 0,
      difficultyGap: Math.abs(question.difficulty - targetDifficulty(mastery)),
      lastAnswered: lastAnswered.get(question.id) ?? Number.MIN_SAFE_INTEGER,
    };
  });

  // Stable sort preserves bank order when candidates have equal priority.
  candidates.sort((a, b) =>
    a.mastery - b.mastery ||
    a.attempts - b.attempts ||
    a.difficultyGap - b.difficultyGap ||
    a.lastAnswered - b.lastAnswered
  );
  return candidates[0]?.question ?? null;
}

import { LearningAttempt, TopicMastery } from '../models/learner.models';

// Difficulty-weighted beta-style estimate with a neutral prior.
// Correct hard answers and incorrect easy answers carry more evidence.
export function assessTopics(attempts: readonly LearningAttempt[]): TopicMastery[] {
  const topics = new Map<string, { positive: number; negative: number; attempts: number; correct: number }>();
  for (const attempt of attempts) {
    const row = topics.get(attempt.topic) ?? { positive: 1, negative: 1, attempts: 0, correct: 0 };
    row.attempts++;
    if (attempt.correct) {
      row.correct++;
      row.positive += attempt.difficulty;
    } else {
      row.negative += 4 - attempt.difficulty;
    }
    topics.set(attempt.topic, row);
  }
  return Array.from(topics, ([topic, row]) => ({
    topic, attempts: row.attempts, correct: row.correct,
    mastery: Math.round(100 * row.positive / (row.positive + row.negative)),
  })).sort((a, b) => a.mastery - b.mastery || a.topic.localeCompare(b.topic));
}

export type Difficulty = 1 | 2 | 3;
export interface LearningAttempt {
  readonly questionId: string;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly correct: boolean;
  readonly answeredAt: string;
}
export interface TopicMastery {
  readonly topic: string;
  readonly mastery: number;
  readonly attempts: number;
  readonly correct: number;
}
export interface LearnerProfile {
  readonly attempts: readonly LearningAttempt[];
  readonly topics: readonly TopicMastery[];
}

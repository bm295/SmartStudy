import { Component, inject, signal } from '@angular/core';
import { LearnerModelService } from '../../core/services/learner-model.service';
import { selectPracticeQuestion } from './adaptive-practice';
import { PRACTICE_QUESTIONS } from './practice-questions';

@Component({
  selector: 'smartstudy-flashcards',
  standalone: true,
  styleUrl: './flashcards.component.scss',
  templateUrl: './flashcards.component.html',
})
export class FlashcardsComponent {
  private readonly learner = inject(LearnerModelService);
  readonly Math = Math;
  readonly notesGenerationMessage = 'Generating flashcards and practice questions from your notes is planned. For now, try the sample practice questions below.';
  readonly questions = PRACTICE_QUESTIONS;
  private readonly seenIds = new Set<string>();
  readonly currentIndex = signal(0);
  readonly selectedIndex = signal<number | null>(null);
  readonly correctCount = signal(0);
  // Snapshot the question so recording an answer cannot change its feedback.
  readonly currentQuestion = signal(selectPracticeQuestion(this.questions, this.learner.profile(), this.seenIds));

  chooseAnswer(index: number): void {
    const question = this.currentQuestion();
    if (!question || this.selectedIndex() !== null || !Number.isInteger(index) || index < 0 || index >= question.options.length) return;
    this.selectedIndex.set(index);
    this.learner.recordAnswer({ questionId: question.id, topic: question.topic, difficulty: question.difficulty, correct: index === question.correctIndex });
    if (index === question.correctIndex) this.correctCount.update(count => count + 1);
  }

  nextQuestion(): void {
    const question = this.currentQuestion();
    if (!question || this.selectedIndex() === null) return;
    this.seenIds.add(question.id);
    this.currentIndex.update(index => index + 1);
    this.currentQuestion.set(selectPracticeQuestion(this.questions, this.learner.profile(), this.seenIds));
    this.selectedIndex.set(null);
  }

  restart(): void {
    this.seenIds.clear();
    this.currentIndex.set(0);
    this.selectedIndex.set(null);
    this.correctCount.set(0);
    this.currentQuestion.set(selectPracticeQuestion(this.questions, this.learner.profile(), this.seenIds));
  }
}

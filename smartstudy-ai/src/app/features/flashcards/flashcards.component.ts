import { Component, computed, inject, signal } from '@angular/core';

import { LearnerModelService } from '../../core/services/learner-model.service';
import { Difficulty } from '../../core/models/learner.models';

interface PracticeQuestion {
  id: string;
  topic: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const FIRST_QUESTION_INDEX = 0;
const INITIAL_CORRECT_COUNT = 0;

@Component({
  selector: 'smartstudy-flashcards',
  standalone: true,
  styleUrl: './flashcards.component.scss',
  templateUrl: './flashcards.component.html',
})
export class FlashcardsComponent {
  private readonly learner = inject(LearnerModelService);
  readonly Math = Math;
  readonly questions: PracticeQuestion[] = [
    {
      id: 'math-derivative-1', topic: 'Calculus', difficulty: 2,
      question: 'What is a derivative?',
      options: ['The limit of a rate of change', 'The area under a curve', 'A constant value'],
      correctIndex: 0,
      explanation: 'A derivative describes the instantaneous rate at which a function changes.',
    },
    {
      id: 'http-auth-1', topic: 'HTTP authentication', difficulty: 1,
      question: 'What does HTTP 401 mean?',
      options: ['Not Found', 'Unauthorized', 'Internal Server Error'],
      correctIndex: 1,
      explanation: 'HTTP 401 means the request lacks valid authentication credentials.',
    },
  ];

  readonly currentIndex = signal(FIRST_QUESTION_INDEX);
  readonly selectedIndex = signal<number | null>(null);
  readonly correctCount = signal(INITIAL_CORRECT_COUNT);
  readonly currentQuestion = computed(() => this.questions[this.currentIndex()] ?? null);

  chooseAnswer(index: number): void {
    const question = this.currentQuestion();
    if (!question || this.selectedIndex() !== null || index < 0 || index >= question.options.length) return;

    this.selectedIndex.set(index);
    this.learner.recordAnswer({ questionId: question.id, topic: question.topic, difficulty: question.difficulty, correct: index === question.correctIndex });
    if (index === question.correctIndex) this.correctCount.update((count) => count + 1);
  }

  nextQuestion(): void {
    if (this.selectedIndex() === null) return;
    this.currentIndex.update((index) => index + 1);
    this.selectedIndex.set(null);
  }

  restart(): void {
    this.currentIndex.set(FIRST_QUESTION_INDEX);
    this.selectedIndex.set(null);
    this.correctCount.set(INITIAL_CORRECT_COUNT);
  }
}


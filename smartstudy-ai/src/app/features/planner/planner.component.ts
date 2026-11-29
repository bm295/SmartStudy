import { Component, signal } from '@angular/core';
import { PlannerService } from '../../core/services/planner.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'smartstudy-planner',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <h2>AI Study Planner</h2>
      <p>You don't have a personal plan yet. Start by <a routerLink="/">setting a study goal on your dashboard</a>. Custom plans are not yet available.</p>
      <h3>Example plan</h3>
      <p>For 24 Algorithms topics over 8 days, with 120 minutes available per day:</p>
      <p>Days left: {{ plan().daysLeft }}</p>
      <p>Topics/day: {{ plan().topicsPerDay }}</p>
      <p>Recommended Pomodoro sessions/day: {{ plan().recommendedSessions }}</p>
    </section>
  `,
})
export class PlannerComponent {
  private readonly plannerService = new PlannerService();

  readonly plan = signal(
    this.plannerService.buildPlan({
      subject: 'Algorithms',
      totalTopics: 24,
      deadlineISO: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
      availableMinutesPerDay: 120,
    }),
  );
}

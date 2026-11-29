import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter, Router } from '@angular/router';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand')?.textContent).toContain('SmartStudy');
    expect(compiled.querySelector('nav')?.textContent).toContain('Practice');
  });

  it('shows the hero links on the home route and hides them on other routes', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([{ path: 'planner', component: App }])] });
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.hero-primary')?.getAttribute('href')).toBe('#goal-title');
    expect(root.querySelector('.hero-secondary')?.getAttribute('href')).toBe('#how-it-works');
    await router.navigateByUrl('/planner');
    await fixture.whenStable();
    expect(root.querySelector('.hero')).toBeNull();
  });
});

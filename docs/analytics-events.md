# Proposed analytics events

These events are a measurement plan, not existing instrumentation. Implement them only after defining consent, retention, access controls, and a stable pseudonymous identifier; never send names, email addresses, goal text, uploaded material, question text, or answers as event properties. The demo login's changing ID is not sufficient for cohort measurement.

Each event should carry an event ID for deduplication, a UTC timestamp, and an appropriate pseudonymous visitor or account ID where permitted. Link a visitor to an account only when permitted and technically reliable. Emit each event after the stated outcome; do not invent events for features that are unavailable.

| Event | When to record | Status / suggested non-sensitive properties |
| --- | --- | --- |
| `landing_page_viewed` | A visitor views the landing page. | Planned; route or campaign source where permitted. |
| `signup` | A new account is successfully created. | Planned; demo login is not signup. |
| `create_goal` | A nonempty study goal is successfully saved or updated. | Goal saving exists locally; telemetry and verified persistence do not. No goal text. |
| `practice_answered` | A practice answer is submitted. | Practice exists; telemetry does not. No question content or selected answer. |
| `complete_task` | A study task is marked complete. | Planned; task completion is not implemented. |
| `start_pomodoro` | A focus timer actually starts. | Planned; no working timer exists. |
| `generate_flashcards` | A generation request successfully produces a flashcard set. | Planned; generation is not implemented. Do not send source notes or generated content. |
| `upgrade_click` | A user selects a visible upgrade call to action. | Planned; record the destination tier if present. A click is not a purchase. |
| `premium_subscription_started` | A paid Premium subscription starts successfully, confirmed by the billing system. | Planned; use a deduplicated server-side billing event without payment details or personal information. |

Validate event counts and duplicate handling in a test environment, document consent coverage, and compare server-confirmed purchases against billing records before relying on reports.

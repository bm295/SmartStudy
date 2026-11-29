# Marketability metrics

These are proposed definitions, not live reports. Analytics, stable accounts, subscriptions, and several measured features are not yet implemented. See [analytics events](analytics-events.md) for the events needed; establish appropriate consent, stable pseudonymous identity, and deduplication before collecting them.

Use UTC timestamps and distinct people within each stated period. Exclude internal testers and obvious test traffic from launch reporting. Report cohort size, dates, and incomplete data alongside percentages.

| Metric | Definition | Reporting notes |
| --- | --- | --- |
| Landing page conversion | Distinct visitors who complete signup within 7 days of their first landing-page visit ÷ distinct landing-page visitors in that cohort × 100. | Requires consented, reliable linkage between the visit and signup. Only report visitors with a full 7-day observation window. |
| Signups | Count of distinct people who complete account signup during the reporting period. | Count completed signups, not button clicks or demo logins. |
| Activation rate | Distinct signed-up people who save a nonempty goal **and** answer a practice question within 7 days of signup ÷ distinct signups in the cohort × 100. | Either action may come first. Report only signups with a full 7-day window. |
| Weekly active users (WAU) | Distinct signed-in people who save a nonempty goal or answer a practice question during a Monday–Sunday UTC week. | Count each person once, even across multiple sessions. |
| Week-one retention | Distinct people in a signup cohort who save a nonempty goal or answer a practice question during days 7–13 after signup ÷ all distinct signups in that cohort × 100. | Day 0 begins at signup; days 7–13 mean 168 hours through less than 336 hours after signup. Wait until every included person has a full 14-day window. |
| Premium conversion | Distinct people who start a paid Premium subscription within 30 days of signup ÷ distinct signups in that cohort × 100. | Count successful paid subscriptions, not upgrade clicks; wait for a full 30-day window. Not measurable until paid subscriptions exist. |

If identity or consent prevents reliable linkage, mark the affected metric unavailable instead of treating missing data as zero. The current demo login creates a new ID on each login, so it cannot reliably measure person-level cohorts or retention.

# Beta success criteria

These are proposed targets, not observed results. Before the beta, implement consented measurement with stable pseudonymous participant IDs, event validation, and a way to exclude staff and duplicate testers. The current demo login changes user ID each time, so it cannot reliably establish these cohorts. For early research, recruit only participants permitted under the beta's privacy and consent arrangements.

Define the beta cohort as distinct eligible testers who complete signup during the predefined beta recruitment period. Record each person's signup time in UTC. At final evaluation, include only people with a complete 14-day observation window; do not assume missing tracking means inactivity. If identity or tracking is unreliable, report the result as inconclusive.

| Criterion | Success threshold | Measurement |
| --- | --- | --- |
| Testers | At least **20** distinct eligible testers in the beta cohort. | Deduplicated completed signups, excluding staff and test accounts. |
| Activation | At least **50%** of the beta cohort. | Save a nonempty study goal and answer at least one practice question within 7 days of signup, in either order. |
| Week-one retention | At least **30%** of the beta cohort. | Save a nonempty goal or answer a practice question from 168 hours after signup until less than 336 hours after signup. |

All three thresholds must be met for the beta to meet these criteria. For a fully observed cohort of exactly 20 testers, that means at least 10 activated and at least 6 returned in the retention window. Report the actual numerator, denominator, cohort dates, and any measurement gaps with the outcome. See [marketability metrics](marketability-metrics.md) for the shared definitions.

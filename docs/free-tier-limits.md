# Proposed Free tier limits

These limits are product-planning assumptions, not current app restrictions. Custom subjects, AI generation, saved plans, accounts, and subscription enforcement are not yet implemented.

| Resource | Proposed limit | Counting rule |
| --- | --- | --- |
| Subjects | 3 saved subjects per account | Each saved subject counts once; deleting one frees a slot. |
| AI generations | 10 successful generations per account per calendar month | One completed request producing a set of flashcards or practice questions counts as one generation. Failed requests do not count. The allowance resets at the start of each month in UTC; unused generations do not roll over. |
| Saved plans | 1 saved plan per account | Each saved plan counts, including archived plans; deleting it frees the slot. |

Before release, validate these limits with students and confirm how limits and existing data behave when a user changes plans.

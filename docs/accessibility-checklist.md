# Accessibility checklist

Run these checks on the current app across desktop and mobile layouts. Unchecked items are checks to perform, not claims that the app already passes.

- [ ] **Keyboard navigation:** Reach and operate every link, button, input, and interactive control using only the keyboard; check the order is logical and there are no keyboard traps.
- [ ] **Focus states:** Ensure keyboard focus is clearly visible, is not hidden by other content, and moves to an appropriate place after navigation or dynamic changes.
- [ ] **Color contrast:** Check text, controls, and focus indicators against their backgrounds with a contrast checker; aim for at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for meaningful UI components and focus indicators.
- [ ] **Readable font sizes:** Check text remains legible without clipping or horizontal page scrolling when zoomed to 200%, including on narrow screens.
- [ ] **Labels:** Give every input and control a clear, programmatically associated label; check headings, landmarks, and link text with a screen reader.
- [ ] **Feedback:** Make answer feedback and form errors understandable without relying on color alone, and ensure screen readers can detect updates.
- [ ] **Touch targets:** Check controls are easy to tap without accidentally activating adjacent controls on mobile.

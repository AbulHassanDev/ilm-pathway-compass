# CSS General Science & Ability MCQ Banks

## Goal
Add exactly 500 usable multiple-choice questions for each General Science and General Ability module in the CSS General Science & Ability subject, organized by topic.

## Implementation
- Create a dedicated browser-safe question-bank module with stable IDs, module/topic labels, four options, correct answer index, and explanation for every question.
- Author science questions across core CSS GSA science topics and ability questions across arithmetic, algebra, geometry, statistics, and reasoning. Use deterministic numeric variants only where the question and answer remain valid; avoid repeating lesson questions or mislabeling generated filler as official material.
- Merge the new bank into CSS practice without changing other subjects. Add module/topic filters and pagination so the 1,000-question bank remains practical to browse.
- Score only the submitted question set; validate subject, question IDs, and answer indices on the authenticated server before persisting mock attempts.
- Add tests asserting exactly 500 questions per module, unique IDs, four options, valid answer indexes, and selection-based scoring.

## Verification
Run the catalogue/practice tests, check the preview build log, and verify the CSS General Science & Ability module filters and paginated questions in the browser. These are original practice questions, not FPSC past-paper questions.

## Technical details
Keep question content in a shared browser-safe module; preserve existing CSS course and lesson routes. Keep privileged attempt persistence inside the existing authenticated server function and validate incoming question IDs against the same question catalogue.

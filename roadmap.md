# Roadmap
- [x] Create a creative platform name and professional logo.
- [x] Build the W3Schools-style lesson workspace and navigation.
- [x] Verify lesson navigation, search, practice, and mobile layout.

## Requirements correction
- [x] Add the initial W3Schools-style homepage with searchable learning paths.
- [x] Establish catalogue → course → module → lesson navigation and distinct exam paths.
- [x] Audit functional requirements and implement core learning and practice flows.
- [x] Verify homepage-to-lesson and practice flows; identify remaining requirements honestly.

## Verification blocker
- [ ] Verify saved notes, bookmarks, profile and mock history with a real signed-in account — Cloud has no auth users; learner must sign up and confirm email.

## Remaining specification scope
- Official syllabus mapping, complete lesson content and past-paper source/year data require verified editorial material.
- Draft/review/publish CMS, protected administrator controls/audit history, notifications and AI tutor are not implemented in this correction.
- Question-level saving and full attempt replay remain outside the current lesson-bookmark and score-history implementation.

## Complete course material
- [x] Expand CSS web development into a complete beginner-to-project curriculum.
- [x] Add topic-specific examples, exercises, solutions and reference material to the lesson reader.
- [x] Verify curriculum navigation, editable examples and practice coverage.

## Remove web development
- [x] Remove web courses from navigation, homepage, catalogue and practice; verify exam subjects remain available.

## CSS General Science & Ability MCQs
- [x] Add exactly 500 original practice MCQs for the General Science module and 500 for the General Ability module.
- [x] Integrate module/topic filtering, pagination and selected-question scoring.
- [x] Verify CSS module/topic filters and pagination in the browser.

## Complete CSS MCQ banks
- [ ] Author 500 MCQs for each of the six compulsory CSS subjects (3,000 total), organised by topic.
- [ ] Merge the MCQ bank into the practice area: topic-wise practice with pagination and a 25-question timed mock.
- [ ] Score attempts server-side over the answered set; keep stored attempts consistent.
- [ ] Add catalogue tests for bank size, unique ids and valid answers; verify the practice page in the browser.

## CSS Current Affairs FAQs
- [x] Add 300 original question-and-answer entries across thirty syllabus-aligned topics.
- [x] Render accessible expandable FAQs in the Current Affairs lesson with official references.
- [x] Verify the entry count, answers, mobile layout and lesson route.

## Account-backed Current Affairs FAQ progress
- [ ] Store reviewed FAQ IDs on the learner’s owner-scoped lesson-progress record.
- [ ] Add review controls, a progress count and a resume action for the next unread FAQ.
- [ ] Keep signed-out progress session-only and provide a clear sign-in path to save it.
- [ ] Verify signed-in save/reload/resume, mobile display and progress validation.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use TanStack file routes for course and lesson URLs; keep lesson content in a shared browser-safe catalogue so search and sequential navigation use the same source.
- Keep the learning workspace frontend-only until account or persistence functionality is requested; session progress must not imply permanent storage.
- Express the W3Schools-style learning hierarchy through shared navigation and a responsive topic sidebar, with original branding and educational content.

- Separate list routes from detail routes with file-route index naming, so detail pages do not render inside non-layout catalogue pages.
- Use authenticated server functions and owner-scoped Cloud policies for durable learner records; store FAQ review IDs on `lesson_progress` to reuse its per-lesson ownership boundary, while signed-out progress remains session-only.
- Persist quiz attempts only through authenticated server scoring, with browser INSERT revoked, so learners cannot forge stored results.
- Render editable CSS examples in a script-disabled, network-disabled sandbox iframe to isolate user input.

- Keep full course content in dedicated browser-safe curriculum modules with optional sections, example markup, and exercises; the shared catalogue remains the source for navigation and quiz questions.
- Keep large exam MCQ banks in dedicated browser-safe modules and merge them through the shared catalogue so practice and server scoring use the same question source.
- Store course FAQ collections as topic-grouped Q&A lesson data and render them with semantic disclosures so they remain accessible and separate from scored MCQs.

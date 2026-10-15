REVOKE INSERT ON public.quiz_attempts FROM authenticated;
DROP POLICY IF EXISTS attempts_insert ON public.quiz_attempts;
COMMENT ON TABLE public.quiz_attempts IS 'Learners can read their own attempts. Only authenticated server scoring may insert results.';
CREATE INDEX IF NOT EXISTS lesson_progress_user_visited_idx ON public.lesson_progress(user_id, visited_at DESC);
CREATE INDEX IF NOT EXISTS quiz_attempts_user_submitted_idx ON public.quiz_attempts(user_id, submitted_at DESC);
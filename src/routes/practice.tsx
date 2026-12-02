import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { SiteHeader, SiteFooter } from '@/components/learning/SiteHeader';
import { useLearner } from '@/components/learning/LearnerProvider';
import { allCourses, questionBank, scorePractice, examPaths } from '@/lib/catalogue';
import { submitPractice } from '@/lib/learner.functions';
import { pageHead } from '@/lib/seo';

type Search = { subject?: string | undefined; mode?: string | undefined; exam?: string | undefined };
type PracticeQuestion = ReturnType<typeof questionBank>[number];
const PAGE_SIZE = 10;
const MOCK_SIZE = 25;

export const Route = createFileRoute('/practice')({
  validateSearch: (search: Record<string, unknown>): Search => ({
    subject: typeof search['subject'] === 'string' ? search['subject'] : undefined,
    mode: typeof search['mode'] === 'string' ? search['mode'] : undefined,
    exam: typeof search['exam'] === 'string' ? search['exam'] : undefined,
  }),
  head: () => pageHead('Practice Questions & Mock Tests', 'Practice original foundation questions by subject, module, and topic, then review answers and explanations.'),
  component: PracticePage,
});

function PracticePage() {
  const search = Route.useSearch();
  const { user } = useLearner();
  const submit = useServerFn(submitPractice);
  const [subject, setSubject] = useState(search.subject ?? 'all');
  const [mode, setMode] = useState(search.mode === 'mock' ? 'mock' : 'topic');
  const [module, setModule] = useState('');
  const [topic, setTopic] = useState('');
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(600);
  const [result, setResult] = useState<ReturnType<typeof scorePractice> | null>(null);
  const [resultAnswers, setResultAnswers] = useState<Record<string, number>>({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const bank = useMemo(() => questionBank().filter((question) => subject === 'all' || question.course === subject), [subject]);
  const modules = useMemo(() => [...new Set(bank.flatMap((question) => question.module ? [question.module] : []))], [bank]);
  const filteredBank = useMemo(() => bank.filter((question) => (!module || question.module === module) && (!topic || question.topic === topic)), [bank, module, topic]);
  const topics = useMemo(() => [...new Set(bank.filter((question) => !module || question.module === module).map((question) => question.topic))], [bank, module]);
  const questions = mode === 'mock' ? filteredBank.slice(0, MOCK_SIZE) : filteredBank.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const pageCount = Math.max(1, Math.ceil(filteredBank.length / PAGE_SIZE));

  async function finish() {
    if (busy || questions.length === 0) return;
    setBusy(true);
    setResultAnswers(answers);
    try {
      const scored = user && mode === 'mock'
        ? await submit({ data: { course: subject, answers, questionIds: questions.map((question) => question.id) } })
        : { ...scorePractice(subject, answers, questions.map((question) => question.id)), score: questions.filter((question) => answers[question.id] === question.answer).length, total: questions.length };
      setResult(scored);
      setStarted(false);
      setMessage(user && mode === 'mock' ? 'Attempt saved to your learning history.' : '');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!started || result || mode !== 'mock') return;
    const timer = setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [started, result, mode]);

  useEffect(() => {
    if (started && remaining === 0) void finish();
  }, [remaining, started]);

  function reset() {
    setAnswers({});
    setResultAnswers({});
    setResult(null);
    setStarted(false);
    setRemaining(600);
    setPage(0);
    setMessage('');
  }

  return <><SiteHeader/><main className="directory-page">
    <span className="home-eyebrow">LEARN BY DOING</span>
    <h1>Practice & mock tests</h1>
    <p>Original foundation questions — not official past papers.</p>
    {search.exam && <p className="form-message">{examPaths.find((exam) => exam.slug === search.exam)?.name} foundation practice. Confirm the current official exam format with the recruiting authority.</p>}
    <div className="view-tabs">
      <Button variant={mode === 'topic' ? 'default' : 'outline'} onClick={() => { setMode('topic'); reset(); }}>Topic questions</Button>
      <Button variant={mode === 'mock' ? 'default' : 'outline'} onClick={() => { setMode('mock'); reset(); }}>Timed mock test</Button>
      <Button asChild variant="outline"><Link to="/my-learning">Saved lessons & history</Link></Button>
    </div>
    <div className="catalogue-controls">
      <label>Subject<select aria-label="Practice subject" disabled={started} value={subject} onChange={(event) => { setSubject(event.target.value); setModule(''); setTopic(''); reset(); }}>
        <option value="all">All subjects</option>{allCourses.map((course) => <option value={course.slug} key={course.slug}>{course.label}</option>)}
      </select></label>
      {modules.length > 0 && <label>Module<select aria-label="Practice module" disabled={started} value={module} onChange={(event) => { setModule(event.target.value); setTopic(''); reset(); }}>
        <option value="">All modules</option>{modules.map((item) => <option value={item} key={item}>{item}</option>)}
      </select></label>}
      <label>Topic<select aria-label="Practice topic" disabled={started} value={topic} onChange={(event) => { setTopic(event.target.value); reset(); }}>
        <option value="">All topics</option>{topics.map((item) => <option value={item} key={item}>{item}</option>)}
      </select></label>
      <span>{filteredBank.length} questions · IlmPath original practice</span>
    </div>
    {mode === 'mock' && !started && !result ? <section className="mock-intro">
      <h2>Foundation mock test</h2><p>{questions.length} questions · 10 minutes · Review after submission</p>
      <Button onClick={() => { reset(); setStarted(true); }}>Start test</Button>
      {!user && <p>Sign in to save your attempt. <Link to="/auth">Sign in →</Link></p>}
    </section> : <>
      {started && <div className="test-timer" role="timer">Time remaining: {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</div>}
      {result && <section className="result-summary"><h2>Your result: {result.score} / {result.total}</h2><Button onClick={reset}>Practice again</Button></section>}
      {(result?.review ?? questions).map((question, index) => <QuestionItem key={question.id} question={question} number={mode === 'mock' ? index + 1 : page * PAGE_SIZE + index + 1} selected={result ? resultAnswers[question.id] : answers[question.id]} result={result} disabled={busy} onChoose={(value) => setAnswers((current) => ({ ...current, [question.id]: value }))}/>)}
      {!result && mode === 'topic' && <div className="view-tabs" aria-label="Question pages">
        <Button variant="outline" disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}>Previous</Button>
        <span>Page {page + 1} of {pageCount}</span>
        <Button variant="outline" disabled={page + 1 >= pageCount} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}>Next</Button>
      </div>}
      {!result && <Button onClick={finish} disabled={busy || !Object.keys(answers).some((id) => questions.some((question) => question.id === id))}>{busy ? 'Checking…' : 'Submit answers'}</Button>}
    </>}
    {message && <p role="status">{message}</p>}
  </main><SiteFooter/></>;
}

function QuestionItem({ question, number, selected, result, disabled, onChoose }: {
  question: PracticeQuestion | ReturnType<typeof scorePractice>['review'][number];
  number: number;
  selected: number | undefined;
  result: ReturnType<typeof scorePractice> | null;
  disabled: boolean;
  onChoose: (value: number) => void;
}) {
  return <section className="bank-question" key={question.id}>
    <span>{'module' in question && question.module ? `${question.subject} · ${question.module} · ${question.topic}` : `${question.subject} · ${question.topic}`}</span>
    <h2>{number}. {question.question}</h2>
    <div className="answers">{question.options.map((option, index) => <label className={`answer ${selected === index ? 'chosen' : ''} ${result && question.answer === index ? 'correct' : ''}`} key={`${question.id}-${index}`}>
      <input type="radio" name={question.id} checked={selected === index} disabled={!!result || disabled} onChange={() => onChoose(index)}/>{option}
    </label>)}</div>
    {result && <div className="answer-feedback"><strong>{selected === question.answer ? 'Correct' : 'Review this answer'}</strong><p>{question.explanation}</p></div>}
  </section>;
}
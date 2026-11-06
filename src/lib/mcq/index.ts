// MCQ bank for the six compulsory CSS papers, organised by topic.
// Seeds are authored [topic, question, options, answerIndex, explanation] tuples.
export type McqSeed = [topic: string, question: string, options: string[], answer: number, explanation: string];
export type Mcq = { id: string; course: string; subject: string; topic: string; question: string; options: string[]; answer: number; explanation: string };

import { seeds as englishEssay } from './css-english-essay';
import { seeds as englishPrecis } from './css-english-precis';
import { seeds as generalScience } from './css-general-science';
import { seeds as currentAffairs } from './css-current-affairs';
import { seeds as pakistanAffairs } from './css-pakistan-affairs';
import { seeds as islamicStudies } from './css-islamic-studies';

const MCQ_SUBJECTS: { course: string; subject: string; seeds: McqSeed[] }[] = [
  { course: 'css-english-essay', subject: 'English Essay', seeds: englishEssay },
  { course: 'css-english-precis', subject: 'Précis & Composition', seeds: englishPrecis },
  { course: 'css-general-science', subject: 'General Science & Ability', seeds: generalScience },
  { course: 'css-current-affairs', subject: 'Current Affairs', seeds: currentAffairs },
  { course: 'css-pakistan-affairs', subject: 'Pakistan Affairs', seeds: pakistanAffairs },
  { course: 'css-islamic-studies', subject: 'Islamic Studies', seeds: islamicStudies },
];

export const allMcqs: Mcq[] = MCQ_SUBJECTS.flatMap(({ course, subject, seeds }) =>
  seeds.map((s, i) => ({ id: `${course}/mcq-${i + 1}`, course, subject, topic: s[0], question: s[1], options: s[2], answer: s[3], explanation: s[4] })));

export function mcqCount(course: string): number {
  return allMcqs.filter(m => m.course === course).length;
}

export function mcqTopics(course: string): string[] {
  return [...new Set(allMcqs.filter(m => m.course === course).map(m => m.topic))];
}

// Deterministic evenly-spaced sample so the mock set is stable between render and submission.
export function mockSet(course: string | undefined, size = 25): Mcq[] {
  const pool = course ? allMcqs.filter(m => m.course === course) : allMcqs;
  const stride = Math.max(1, Math.floor(pool.length / size));
  const out: Mcq[] = [];
  for (let i = 0; i < pool.length && out.length < size; i += stride) out.push(pool[i]!);
  return out;
}

import { describe, expect, it } from 'vitest';
import { getCourse, modulesFor, examPaths, scorePractice } from './catalogue';
describe('course and exam hierarchy',()=>{
 it('keeps web CSS separate from the CSS competitive exam',()=>{expect(getCourse('css-web')?.label).toBe('CSS');expect(examPaths.find(e=>e.slug==='css')?.fullName).toBe('Central Superior Services');expect(examPaths.find(e=>e.slug==='css')?.subjects).not.toContain('css-web')});
 it('exposes course modules with their own ordered lessons',()=>{expect(modulesFor('pakistan-studies').map(m=>m.name)).toEqual(['Pakistan Studies Tutorial','History & Independence','Constitution & Governance','Geography & Resources']);expect(modulesFor('pakistan-studies')[1]?.lessons.map(l=>l.slug)).toEqual(['pakistan-movement','lahore-resolution'])});
 it('scores answers against the subject catalogue rather than a client score',()=>{expect(scorePractice('pakistan-studies',{'pakistan-studies/introduction':1,'pakistan-studies/pakistan-movement':2}).score).toBe(2);expect(scorePractice('pakistan-studies',{'pakistan-studies/introduction':0}).score).toBe(0);expect(scorePractice('pakistan-studies',{}).total).toBe(5)});
});

describe('complete CSS curriculum',()=>{
 it('provides nine ordered modules and 26 lessons ending in a project',()=>{const course=getCourse('css-web');expect(course?.lessons).toHaveLength(26);expect(modulesFor('css-web')).toHaveLength(9);expect(course?.lessons[0]?.slug).toBe('introduction');expect(course?.lessons.at(-1)?.slug).toBe('final-project');expect(new Set(course?.lessons.map(l=>l.slug)).size).toBe(26)});
 it('supplies explanations, runnable examples, exercises and valid quizzes for every lesson',()=>{const lessons=getCourse('css-web')?.lessons??[];expect(lessons.length).toBe(26);for(const lesson of lessons){expect(lesson.sections?.length).toBeGreaterThanOrEqual(2);expect(lesson.example?.css.length).toBeGreaterThan(0);expect(lesson.example?.html.length).toBeGreaterThan(0);expect(lesson.exercise?.solution.length).toBeGreaterThan(0);expect(lesson.answer).toBeGreaterThanOrEqual(0);expect(lesson.answer).toBeLessThan(lesson.options.length);expect(lesson.references?.length).toBeGreaterThan(0)}});
 it('scores all CSS lesson questions from the shared curriculum',()=>{const lessons=getCourse('css-web')?.lessons??[];const answers=Object.fromEntries(lessons.map(l=>[`css-web/${l.slug}`,l.answer]));expect(scorePractice('css-web',answers)).toMatchObject({score:26,total:26})});
});

import { describe, expect, it } from 'vitest';
import { getCourse, modulesFor, examPaths, scorePractice, allCourses, questionBank } from './catalogue';
describe('course and exam hierarchy',()=>{
 it('removes web development while retaining the CSS competitive exam',()=>{expect(getCourse('css-web')).toBeUndefined();expect(getCourse('web-development')).toBeUndefined();expect(allCourses.map(c=>c.slug)).not.toContain('css-web');expect(questionBank().some(q=>['css-web','web-development'].includes(q.course))).toBe(false);expect(examPaths.find(e=>e.slug==='css')?.fullName).toBe('Central Superior Services');expect(examPaths.find(e=>e.slug==='css')?.subjects).not.toContain('css-web')});
 it('exposes course modules with their own ordered lessons',()=>{expect(modulesFor('pakistan-studies').map(m=>m.name)).toEqual(['Pakistan Studies Tutorial','History & Independence','Constitution & Governance','Geography & Resources']);expect(modulesFor('pakistan-studies')[1]?.lessons.map(l=>l.slug)).toEqual(['pakistan-movement','lahore-resolution'])});
 it('scores answers against the subject catalogue rather than a client score',()=>{expect(scorePractice('pakistan-studies',{'pakistan-studies/introduction':1,'pakistan-studies/pakistan-movement':2}).score).toBe(2);expect(scorePractice('pakistan-studies',{'pakistan-studies/introduction':0}).score).toBe(0);expect(scorePractice('pakistan-studies',{}).total).toBe(5)});
});


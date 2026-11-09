import { courses } from './learning';
import { cssExamCourses } from './css-exam';
import { cssGsaQuestions } from './css-gsa-mcq';
export type ExamPath={slug:string;name:string;fullName:string;authority:string;jurisdiction:string;source:string;subjects:string[];description:string};
export const examPaths:ExamPath[]=[
 {slug:'css',name:'CSS',fullName:'Central Superior Services',authority:'Federal Public Service Commission (FPSC)',jurisdiction:'Federal / Pakistan',source:'https://www.fpsc.gov.pk/',subjects:cssExamCourses.map(c=>c.slug),description:'All six compulsory CSS papers (600 marks): English Essay, Précis & Composition, General Science & Ability, Current Affairs, Pakistan Affairs and Islamic Studies.'},
 {slug:'pms',name:'PMS',fullName:'Provincial Management Service',authority:'Relevant provincial public service commission',jurisdiction:'Province-specific',source:'',subjects:['english','pakistan-studies','general-knowledge','islamic-studies','mathematics'],description:'Prepare subject by subject, with the recruiting province’s syllabus as your guide.'},
 {slug:'tgt',name:'TGT',fullName:'Trained Graduate Teacher',authority:'Recruiting education department or commission',jurisdiction:'Authority-specific',source:'',subjects:['english','general-knowledge','mathematics','computer-science'],description:'Strengthen subject knowledge for teaching recruitment examinations.'},
 {slug:'grade-17',name:'Grade 17+',fullName:'Government Recruitment',authority:'Recruiting department or commission',jurisdiction:'Post-specific',source:'',subjects:['english','general-knowledge','computer-science','mathematics'],description:'Study foundational subjects for officer-level recruitment tests.'}
];
export const allCourses=[...courses,...cssExamCourses];
export function getCourse(slug:string){return allCourses.find(c=>c.slug===slug)}
export function modulesFor(slug:string){const course=getCourse(slug);return [...new Set(course?.lessons.map(l=>l.section)??[])].map(name=>({name,lessons:course?.lessons.filter(l=>l.section===name)??[]}))}
export function questionBank(){return [...allCourses.filter(c=>c.slug!=='css-general-science').flatMap(c=>c.lessons.map(l=>({id:c.slug+'/'+l.slug,course:c.slug,subject:c.label,topic:l.title,module:undefined as string|undefined,difficulty:'Foundation',source:'IlmPath original practice',year:null,question:l.question,options:l.options,answer:l.answer,explanation:l.explanation}))),...cssGsaQuestions]}
export function scorePractice(course:string,answers:Record<string,number>,questionIds?:string[]){const allowedIds=questionIds?new Set(questionIds):null;const questions=questionBank().filter(q=>(course==='all'||q.course===course)&&(!allowedIds||allowedIds.has(q.id)));return {score:questions.filter(q=>answers[q.id]===q.answer).length,total:questions.length,review:questions.map(q=>({...q,selected:answers[q.id]??null,correct:answers[q.id]===q.answer}))}}

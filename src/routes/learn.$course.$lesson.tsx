import { createFileRoute, notFound } from '@tanstack/react-router';
import { Workspace } from '@/components/learning/Workspace';
import { findCourse } from '@/lib/learning';
export const Route=createFileRoute('/learn/$course/$lesson')({
 loader:({params})=>{const course=findCourse(params.course);const lesson=course?.lessons.find(l=>l.slug===params.lesson);if(!course||!lesson)throw notFound();return {course,lesson}},
 head:({loaderData})=>({meta:[{title:`${loaderData?.lesson.title??'Learn'} — IlmPath`},{name:'description',content:loaderData?.lesson.description??'Structured learning on IlmPath.'},{property:'og:title',content:`${loaderData?.lesson.title??'Learn'} — IlmPath`},{property:'og:description',content:loaderData?.lesson.description??'Learn and practice with IlmPath.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:LessonPage,
});
function LessonPage(){const params=Route.useParams();return <Workspace key={params.course} courseSlug={params.course} lessonSlug={params.lesson}/>}

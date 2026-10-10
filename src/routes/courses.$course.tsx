import { createFileRoute,notFound } from '@tanstack/react-router';
import { CoursePage } from '@/components/learning/CataloguePages';
import { getCourse } from '@/lib/catalogue';
import { pageHead } from '@/lib/seo';
export const Route=createFileRoute('/courses/$course')({loader:({params})=>{const c=getCourse(params.course);if(!c)throw notFound();return c},head:({loaderData})=>pageHead(`${loaderData?.label??'Unavailable'} Tutorial`,`Explore the ${loaderData?.label??'subject'} curriculum, modules, lessons, and exercises.`),component:()=>{const p=Route.useParams();return <CoursePage slug={p.course}/>}});

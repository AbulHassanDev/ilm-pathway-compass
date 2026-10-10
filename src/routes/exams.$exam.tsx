import { createFileRoute,notFound } from '@tanstack/react-router';
import { ExamsPage } from '@/components/learning/CataloguePages';
import { examPaths } from '@/lib/catalogue';
import { pageHead } from '@/lib/seo';
export const Route=createFileRoute('/exams/$exam')({loader:({params})=>{const e=examPaths.find(e=>e.slug===params.exam);if(!e)throw notFound();return e},head:({loaderData})=>pageHead(`${loaderData?.name??'Unavailable'} Exam Path`,loaderData?.description??'Exam preparation on IlmPath.'),component:()=>{const p=Route.useParams();return <ExamsPage slug={p.exam}/>}});

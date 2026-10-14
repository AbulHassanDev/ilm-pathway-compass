import { createFileRoute } from '@tanstack/react-router';
import { CataloguePage } from '@/components/learning/CataloguePages';
import { pageHead } from '@/lib/seo';
export const Route=createFileRoute('/courses/')({validateSearch:(s:Record<string,unknown>):{q?:string}=>({q:typeof s.q==='string'?s.q:undefined}),head:()=>pageHead('Tutorials & Learning Paths','Browse subject tutorials, web development courses, and exam paths by topic and recruiting authority.'),component:()=>{const s=Route.useSearch();return <CataloguePage initialQuery={s.q}/>}});

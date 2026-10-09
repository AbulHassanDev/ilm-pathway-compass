import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/components/learning/Workspace';
export const Route = createFileRoute('/')({
 head:()=>({meta:[{title:'IlmPath — Pakistan Studies & Exam Learning'},{name:'description',content:'Learn Pakistan Studies and competitive exam foundations with structured lessons and interactive practice on IlmPath.'},{property:'og:title',content:'IlmPath — Your Path to Knowledge'},{property:'og:description',content:'Topic-by-topic learning and practice for Pakistan’s exam learners.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <Workspace/>,
});

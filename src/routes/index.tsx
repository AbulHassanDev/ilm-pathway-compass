import { createFileRoute } from '@tanstack/react-router';
import { Homepage } from '@/components/learning/Homepage';
import { pageHead } from '@/lib/seo';
export const Route=createFileRoute('/')({head:()=>pageHead('Learn, Practice & Prepare for Pakistan’s Exams','Explore free tutorials, CSS web development, and CSS, PMS, TGT exam preparation with IlmPath.'),component:Homepage});

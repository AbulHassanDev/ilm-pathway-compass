import { createFileRoute } from '@tanstack/react-router';
import { ExamsPage } from '@/components/learning/CataloguePages';
import { pageHead } from '@/lib/seo';
export const Route=createFileRoute('/exams/')({head:()=>pageHead('Government Exam Preparation','Explore CSS, PMS, TGT, and Grade 17+ foundation learning paths with authority-specific context.'),component:()=> <ExamsPage/>});

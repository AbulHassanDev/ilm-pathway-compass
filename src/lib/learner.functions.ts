import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { getCourse, scorePractice } from './catalogue';
export const readLearning=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const [profile,progress,attempts]=await Promise.all([context.supabase.from('profiles').select('*').eq('id',context.userId).maybeSingle(),context.supabase.from('lesson_progress').select('*').eq('user_id',context.userId).order('visited_at',{ascending:false}),context.supabase.from('quiz_attempts').select('*').eq('user_id',context.userId).order('submitted_at',{ascending:false}).limit(30)]);
 if(profile.error||progress.error||attempts.error)throw new Error('Your saved learning could not be loaded. Please try again.');
 return {profile:profile.data,progress:progress.data??[],attempts:attempts.data??[]};
});
export const saveLesson=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({lesson_key:z.string(),completed:z.boolean().optional(),bookmarked:z.boolean().optional(),notes:z.string().max(10000).optional()})).handler(async({data,context})=>{
 const [cs,ls]=data.lesson_key.split('/');if(!cs||!ls||!getCourse(cs)?.lessons.some(l=>l.slug===ls))throw new Error('Unknown lesson');
 const existing=await context.supabase.from('lesson_progress').select('*').eq('user_id',context.userId).eq('lesson_key',data.lesson_key).maybeSingle();if(existing.error)throw new Error('Your learning could not be saved.'); const {error}=await context.supabase.from('lesson_progress').upsert({lesson_key:data.lesson_key,completed:data.completed??existing.data?.completed??false,bookmarked:data.bookmarked??existing.data?.bookmarked??false,notes:data.notes??existing.data?.notes??'',user_id:context.userId,visited_at:new Date().toISOString()},{onConflict:'user_id,lesson_key'});if(error)throw new Error('Your learning could not be saved. Please try again.');return {ok:true};
});
export const submitPractice=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({course:z.string(),answers:z.record(z.string(),z.number().int().min(0).max(3))})).handler(async({data,context})=>{
 if(data.course!=='all'&&!getCourse(data.course))throw new Error('Unknown subject');const result=scorePractice(data.course,data.answers);const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {error}=await supabaseAdmin.from('quiz_attempts').insert({user_id:context.userId,course_slug:data.course,answers:data.answers,score:result.score,total:result.total});if(error)throw new Error('Your attempt could not be saved. Please try again.');return result;
});
export const saveProfile=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({display_name:z.string().max(100),preferred_exam:z.string().max(100),study_preferences:z.string().max(1000)})).handler(async({data,context})=>{const {error}=await context.supabase.from('profiles').upsert({...data,id:context.userId});if(error)throw new Error('Profile could not be saved');return {ok:true}});
export const reportContent=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({lesson_key:z.string().min(1),message:z.string().min(10).max(3000)})).handler(async({data,context})=>{const {error}=await context.supabase.from('content_feedback').insert({...data,user_id:context.userId});if(error)throw new Error('Feedback could not be submitted');return {ok:true}});

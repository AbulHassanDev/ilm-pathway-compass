import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
const UserContext=createContext<{user:User|null;ready:boolean}>({user:null,ready:false});
export function LearnerProvider({children}:{children:ReactNode}){const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const router=useRouter();const qc=useQueryClient();useEffect(()=>{let active=true;supabase.auth.getUser().then(({data})=>{if(active){setUser(data.user);setReady(true)}});const {data}=supabase.auth.onAuthStateChange((event,session)=>{if(event==='INITIAL_SESSION'){setUser(session?.user??null);setReady(true);return}if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;setUser(session?.user??null);router.invalidate();if(event!=='SIGNED_OUT')qc.invalidateQueries();});return()=>{active=false;data.subscription.unsubscribe()}},[router,qc]);return <UserContext.Provider value={{user,ready}}>{children}</UserContext.Provider>}
export const useLearner=()=>useContext(UserContext);

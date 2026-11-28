import type { ApiResult, CloudTableRows } from './database.types';
import { supabase } from './supabase';

export interface CloudData {
  courses:CloudTableRows['courses'][];
  materials:CloudTableRows['materials'][];
  submaterials:CloudTableRows['submaterials'][];
  assignments:CloudTableRows['assignments'][];
  notes:CloudTableRows['notes'][];
  sessions:CloudTableRows['study_sessions'][];
  goals:CloudTableRows['study_goals'][];
  schedules:CloudTableRows['study_schedules'][];
}

function unwrap<T>(result:ApiResult<T>):T{
  if(result.error)throw result.error;
  return result.data;
}

export async function fetchCloudData():Promise<CloudData>{
  if(!supabase)throw new Error('Supabase belum dikonfigurasi');
  const{data:{user}}=await supabase.auth.getUser();
  if(!user)throw new Error('Login diperlukan');

  const[coursesResult,materialsResult,submaterialsResult,assignmentsResult,notesResult,sessionsResult,goalsResult,schedulesResult]=await Promise.all([
    supabase.from('courses').select('*').eq('user_id',user.id).execute(),
    supabase.from('materials').select('*').eq('user_id',user.id).execute(),
    supabase.from('submaterials').select('*').eq('user_id',user.id).execute(),
    supabase.from('assignments').select('*').eq('user_id',user.id).execute(),
    supabase.from('notes').select('*').eq('user_id',user.id).execute(),
    supabase.from('study_sessions').select('*').eq('user_id',user.id).execute(),
    supabase.from('study_goals').select('*').eq('user_id',user.id).execute(),
    supabase.from('study_schedules').select('*').eq('user_id',user.id).execute()
  ]);

  return{
    courses:unwrap(coursesResult),
    materials:unwrap(materialsResult),
    submaterials:unwrap(submaterialsResult),
    assignments:unwrap(assignmentsResult),
    notes:unwrap(notesResult),
    sessions:unwrap(sessionsResult),
    goals:unwrap(goalsResult),
    schedules:unwrap(schedulesResult)
  };
}

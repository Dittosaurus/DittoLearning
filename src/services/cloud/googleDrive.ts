import { supabase } from './supabase';

export function getGoogleConnectionUrl():string|null{
  const clientId=import.meta.env.VITE_GOOGLE_CLIENT_ID as string|undefined;
  if(!clientId)return null;
  const redirectUri=`${window.location.origin}/oauth/google/callback`;
  const state=crypto.randomUUID?.()??`${Date.now()}`;
  sessionStorage.setItem('ditto.google.oauth.state',state);
  const params=new URLSearchParams({
    client_id:clientId,
    redirect_uri:redirectUri,
    response_type:'code',
    scope:'https://www.googleapis.com/auth/drive.file',
    access_type:'offline',
    prompt:'consent',
    include_granted_scopes:'true',
    state
  });
  return`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function isGoogleDriveConnected():Promise<boolean>{
  if(!supabase)return false;
  const{data:{user}}=await supabase.auth.getUser();
  if(!user)return false;
  const result=await supabase.from('google_drive_connections')
    .select('revoked_at,connected_at')
    .eq('user_id',user.id)
    .maybeSingle();
  if(result.error)return false;
  return Boolean(result.data?.connected_at&&!result.data.revoked_at);
}

export async function disconnectGoogleDrive():Promise<boolean>{
  if(!supabase)return false;
  const{data:{user}}=await supabase.auth.getUser();
  if(!user)return false;
  const result=await supabase.from('google_drive_connections')
    .update({revoked_at:new Date().toISOString()})
    .eq('user_id',user.id)
    .execute();
  return result.error===null;
}

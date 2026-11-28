const url=(import.meta.env.VITE_SUPABASE_URL as string|undefined)?.replace(/\/$/,'');
const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const supabaseConfigured=Boolean(url&&key);
const SESSION='ditto.supabase.session';
type Session={access_token:string;refresh_token:string;user:any|null};

function readSession(){try{return JSON.parse(localStorage.getItem(SESSION)||'null') as Session|null}catch{return null}}
function saveSession(value:Session|null){value?localStorage.setItem(SESSION,JSON.stringify(value)):localStorage.removeItem(SESSION)}
async function api(path:string,init:RequestInit={}){if(!url||!key)throw new Error('Supabase belum dikonfigurasi');const session=readSession();const headers=new Headers(init.headers);headers.set('apikey',key);headers.set('Content-Type','application/json');if(session&&session.access_token)headers.set('Authorization','Bearer '+session.access_token);return fetch(url+path,{...init,headers})}

class TableQuery{
 private tableName:string;
 private filters:Array<[string,string]>=[];
 constructor(table:string){this.tableName=table}
 select(){return this}
 eq(column:string,value:string){this.filters.push([column,value]);return this}
 maybeSingle(){return this.execute().then(result=>({...result,data:result.data&&result.data[0]?result.data[0]:null}))}
 async execute(){let path='/rest/v1/'+this.tableName+'?select=*';for(const pair of this.filters)path+='&'+encodeURIComponent(pair[0])+'=eq.'+encodeURIComponent(pair[1]);const response=await api(path);if(!response.ok)return{data:null,error:new Error(await response.text())};return{data:await response.json(),error:null}}
 async upsert(rows:any,options?:{onConflict?:string;ignoreDuplicates?:boolean}){const query=options&&options.onConflict?'resolution=merge-duplicates&on_conflict='+encodeURIComponent(options.onConflict):'resolution=merge-duplicates';return this.write(rows,'POST',query)}
 async insert(rows:any){return this.write(rows,'POST')}
 async update(rows:any){return this.write(rows,'PATCH')}
 async delete(){const response=await api('/rest/v1/'+this.tableName,{method:'DELETE'});if(!response.ok)return{data:null,error:new Error(await response.text())};return{data:null,error:null}}
 private async write(rows:any,method:string,query=''){const path='/rest/v1/'+this.tableName+(query?'?'+query:'');const response=await api(path,{method,headers:{Prefer:'return=representation'},body:JSON.stringify(rows)});if(!response.ok)return{data:null,error:new Error(await response.text())};const text=await response.text();return{data:text?JSON.parse(text):null,error:null}}
}

const authApi={
 async getSession(){return{data:{session:readSession()}}},
 async getUser(){const session=readSession();return{data:{user:session?session.user:null}}},
 onAuthStateChange(_callback:(event:string,session:Session|null)=>void){return{data:{subscription:{unsubscribe(){}}}}},
 async signUp(input:{email:string;password:string}){const response=await api('/auth/v1/signup',{method:'POST',body:JSON.stringify(input)});const body=await response.json().catch(()=>({}));if(!response.ok)return{data:null,error:new Error(body.msg||body.message||'Registrasi gagal')};if(body.access_token)saveSession({access_token:body.access_token,refresh_token:body.refresh_token,user:body.user});return{data:body,error:null}},
 async signInWithPassword(input:{email:string;password:string}){const response=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify(input)});const body=await response.json().catch(()=>({}));if(!response.ok)return{data:null,error:new Error(body.msg||body.message||'Login gagal')};saveSession({access_token:body.access_token,refresh_token:body.refresh_token,user:body.user});return{data:body,error:null}},
 async resetPasswordForEmail(email:string,_options?:unknown){const response=await api('/auth/v1/recover',{method:'POST',body:JSON.stringify({email})});return response.ok?{error:null}:{error:new Error(await response.text())}},
 async signOut(){saveSession(null);return{error:null}}
};

export const supabase=supabaseConfigured?{auth:authApi,from:(table:string)=>new TableQuery(table)}:null;

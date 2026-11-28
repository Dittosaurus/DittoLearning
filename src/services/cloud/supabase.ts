import type { ApiResult, AuthSession, AuthUser, CloudTableName, CloudTableRows } from './database.types';

const url=(import.meta.env.VITE_SUPABASE_URL as string|undefined)?.replace(/\/$/,'');
const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const supabaseConfigured=Boolean(url&&key);
const SESSION_KEY='ditto.supabase.session';

export class CloudApiError extends Error {
  readonly status:number;
  constructor(message:string,status:number){super(message);this.name='CloudApiError';this.status=status}
}

function isRecord(value:unknown):value is Record<string,unknown>{return typeof value==='object'&&value!==null&&!Array.isArray(value)}
function readSession():AuthSession|null{
  try{
    const parsed:unknown=JSON.parse(localStorage.getItem(SESSION_KEY)||'null');
    if(!isRecord(parsed)||typeof parsed.access_token!=='string'||typeof parsed.refresh_token!=='string'||!isRecord(parsed.user)||typeof parsed.user.id!=='string')return null;
    const user:AuthUser={id:parsed.user.id};
    if(typeof parsed.user.email==='string')user.email=parsed.user.email;
    return{access_token:parsed.access_token,refresh_token:parsed.refresh_token,user};
  }catch{return null}
}
function saveSession(session:AuthSession|null){if(session)localStorage.setItem(SESSION_KEY,JSON.stringify(session));else localStorage.removeItem(SESSION_KEY)}
async function readJson(response:Response):Promise<unknown>{try{return await response.json()}catch{return null}}
function responseError(response:Response,body:unknown){const message=isRecord(body)?body.msg??body.message??body.error_description:undefined;return new CloudApiError(typeof message==='string'?message:response.statusText||'Supabase request gagal',response.status)}

async function request(path:string,init:RequestInit={}):Promise<Response>{
  if(!url||!key)throw new CloudApiError('Supabase belum dikonfigurasi',0);
  const session=readSession();const headers=new Headers(init.headers);headers.set('apikey',key);headers.set('Content-Type','application/json');
  if(session)headers.set('Authorization','Bearer '+session.access_token);
  try{return await fetch(url+path,{...init,headers})}catch(error){throw new CloudApiError(error instanceof Error?error.message:'Koneksi ke Supabase gagal',0)}
}

export interface QueryOptions { onConflict?:string; ignoreDuplicates?:boolean }
type FilterValue=string|number|boolean|null;
type QueryOperation='select'|'update'|'delete';

class TableQuery<Table extends CloudTableName>{
  private readonly table:Table;
  private operation:QueryOperation='select';
  private columns='*';
  private readonly filters:Array<[string,FilterValue]>=[];
  private payload:Partial<CloudTableRows[Table]>|null=null;
  constructor(table:Table){this.table=table}
  select(columns='*'){this.operation='select';this.columns=columns;return this}
  eq(column:keyof CloudTableRows[Table]&string,value:Exclude<FilterValue,null>){this.filters.push([column,value]);return this}
  is(column:keyof CloudTableRows[Table]&string,value:null|boolean){this.filters.push([column,value]);return this}
  update(values:Partial<CloudTableRows[Table]>){this.operation='update';this.payload=values;return this}
  delete(){this.operation='delete';this.payload=null;return this}
  async maybeSingle():Promise<ApiResult<CloudTableRows[Table]|null>>{
    const result=await this.execute();
    if(result.error)return result;
    return{data:result.data[0]??null,error:null};
  }
  async execute():Promise<ApiResult<CloudTableRows[Table][]>>{
    const params=new URLSearchParams();
    if(this.operation==='select')params.set('select',this.columns);
    for(const[column,value]of this.filters){
      const operator=value===null?'is.null':'eq.'+String(value);
      params.append(column,operator);
    }
    const path='/rest/v1/'+this.table+(params.size?'?'+params.toString():'');
    const method=this.operation==='select'?'GET':this.operation==='update'?'PATCH':'DELETE';
    const response=await request(path,{method,headers:this.operation==='select'?undefined:{Prefer:'return=representation'},body:this.operation==='update'?JSON.stringify(this.payload):undefined});
    const body=await readJson(response);
    if(!response.ok)return{data:null,error:responseError(response,body)};
    if(body===null)return{data:[],error:null};
    if(!Array.isArray(body))return{data:null,error:new CloudApiError('Format respons Supabase tidak valid',response.status)};
    return{data:body as CloudTableRows[Table][],error:null};
  }
  async upsert(rows:Partial<CloudTableRows[Table]>|ReadonlyArray<Partial<CloudTableRows[Table]>>,options:QueryOptions={}):Promise<ApiResult<CloudTableRows[Table][]>>{
    const params=new URLSearchParams();
    if(options.onConflict)params.set('on_conflict',options.onConflict);
    const path='/rest/v1/'+this.table+(params.size?'?'+params.toString():'');
    const resolution=options.ignoreDuplicates?'resolution=ignore-duplicates':'resolution=merge-duplicates';
    const response=await request(path,{method:'POST',headers:{Prefer:resolution+',return=representation'},body:JSON.stringify(rows)});
    const body=await readJson(response);
    if(!response.ok)return{data:null,error:responseError(response,body)};
    if(body===null)return{data:[],error:null};
    if(!Array.isArray(body))return{data:null,error:new CloudApiError('Format respons Supabase tidak valid',response.status)};
    return{data:body as CloudTableRows[Table][],error:null};
  }
  async insert(rows:Partial<CloudTableRows[Table]>|ReadonlyArray<Partial<CloudTableRows[Table]>>):Promise<ApiResult<CloudTableRows[Table][]>>{
    const response=await request('/rest/v1/'+this.table,{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify(rows)});
    const body=await readJson(response);
    if(!response.ok)return{data:null,error:responseError(response,body)};
    if(body===null)return{data:[],error:null};
    if(!Array.isArray(body))return{data:null,error:new CloudApiError('Format respons Supabase tidak valid',response.status)};
    return{data:body as CloudTableRows[Table][],error:null};
  }
}

interface AuthResponse {data:unknown;error:CloudApiError|null}
const authApi={
  async getSession():Promise<{data:{session:AuthSession|null}}>{return{data:{session:readSession()}}},
  async getUser():Promise<{data:{user:AuthUser|null};error:null}>{const session=readSession();return{data:{user:session?.user??null},error:null}},
  onAuthStateChange(_callback:(event:string,session:AuthSession|null)=>void){return{data:{subscription:{unsubscribe(){}}}}},
  async signUp(input:{email:string;password:string}):Promise<AuthResponse>{return authenticate('/auth/v1/signup',input,false)},
  async signInWithPassword(input:{email:string;password:string}):Promise<AuthResponse>{return authenticate('/auth/v1/token?grant_type=password',input,true)},
  async resetPasswordForEmail(email:string,options?:{redirectTo?:string}):Promise<{error:CloudApiError|null}>{const response=await request('/auth/v1/recover',{method:'POST',body:JSON.stringify({email,redirect_to:options?.redirectTo})});const body=await readJson(response);return response.ok?{error:null}:{error:responseError(response,body)}},
  async signOut():Promise<{error:null}>{saveSession(null);return{error:null}}
};

async function authenticate(path:string,input:{email:string;password:string},save:boolean):Promise<AuthResponse>{
  const response=await request(path,{method:'POST',body:JSON.stringify(input)});const body=await readJson(response);
  if(!response.ok)return{data:null,error:responseError(response,body)};
  if(save&&isRecord(body)&&typeof body.access_token==='string'&&typeof body.refresh_token==='string'&&isRecord(body.user)&&typeof body.user.id==='string'){
    const user:AuthUser={id:body.user.id};if(typeof body.user.email==='string')user.email=body.user.email;
    saveSession({access_token:body.access_token,refresh_token:body.refresh_token,user});
  }
  return{data:body,error:null};
}

export const supabase=supabaseConfigured?{auth:authApi,from:<Table extends CloudTableName>(table:Table)=>new TableQuery(table)}:null;

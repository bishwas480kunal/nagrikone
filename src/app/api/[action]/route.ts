import {NextRequest,NextResponse} from 'next/server';
import {session,save,act} from '@/lib/demo';
export const dynamic='force-dynamic';
function respond(id:string,data:unknown,status=200){const res=NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}});res.cookies.set('haq_demo',id,{httpOnly:true,sameSite:'strict',path:'/',secure:process.env.NODE_ENV==='production',maxAge:86400});return res}
export async function GET(req:NextRequest){try{const {id,state}=await session(req.cookies.get('haq_demo')?.value);return respond(id,state)}catch{return NextResponse.json({error:'Demo storage unavailable'},{status:503})}}
export async function POST(req:NextRequest,{params}:{params:Promise<{action:string}>}){try{const {id,state}=await session(req.cookies.get('haq_demo')?.value);const {action}=await params;const data=await req.json().catch(()=>({}));try{act(state,action,data.value)}catch(e){return respond(id,{error:e instanceof Error?e.message:'Invalid request'},400)}await save(id,state);return respond(id,state)}catch{return NextResponse.json({error:'Demo storage unavailable'},{status:503})}}

import { createClient } from "npm:@supabase/supabase-js@2.49.4";
const url=Deno.env.get("SUPABASE_URL")!, key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const opt={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}};
const db=createClient(url,key,opt);
const authClient=createClient(url,key,opt);
const site="https://institute.deemarineanalytics.ca";
const cohort="BDH-C1-2026";
const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","Access-Control-Allow-Origin":site,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"authorization,content-type","Vary":"Origin"};
const json=(status:number,data:object)=>new Response(JSON.stringify(data),{status,headers:{...headers,"Content-Type":"application/json"}});
const table=()=>db.from("bdh_mentor_signature_drafts");
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return json(405,{status:"not_allowed"});
 const origin=req.headers.get("origin");
 if(origin && origin!==site)return json(403,{status:"not_allowed"});
 try{
  const token=(req.headers.get("authorization")??"").match(/^Bearer ([A-Za-z0-9_.-]{20,8192})$/)?.[1];
  if(!token)return json(401,{status:"sign_in"});
  const {data:auth,error:authError}=await authClient.auth.getUser(token);
  if(authError||!auth.user)return json(401,{status:"sign_in"});
  const {data:mentor,error:mErr}=await db.from("portal_mentors").select("id").eq("auth_user_id",auth.user.id).eq("is_active",true).maybeSingle();
  if(mErr)return json(503,{status:"unavailable"});
  if(!mentor)return json(403,{status:"not_assigned"});
  const {data:signer,error:sErr}=await db.from("bdh_transcript_signers").select("group_name").eq("mentor_id",mentor.id).eq("cohort_code",cohort).maybeSingle();
  if(sErr)return json(503,{status:"unavailable"});
  if(!signer)return json(403,{status:"not_assigned"});
  const {data:assigned,error:aErr}=await db.from("portal_mentor_group_assignments").select("id").eq("mentor_id",mentor.id).eq("cohort_code",cohort).eq("group_name",signer.group_name).eq("is_active",true).limit(1).maybeSingle();
  if(aErr)return json(503,{status:"unavailable"});
  if(!assigned)return json(403,{status:"not_assigned"});
  const raw=await req.text();
  if(raw.length>323000)return json(413,{status:"too_large"});
  const body=JSON.parse(raw);
  if(body.action==="view"){
   const {data,error}=await table().select("received_at").eq("mentor_id",mentor.id).eq("cohort_code",cohort).gt("expires_at",new Date().toISOString()).maybeSingle();
   return error?json(503,{status:"unavailable"}):json(200,{status:"ready",group:signer.group_name,uploaded:!!data});
  }
  if(body.action==="remove"){
   const {error}=await table().delete().eq("mentor_id",mentor.id).eq("cohort_code",cohort);
   return error?json(503,{status:"unavailable"}):json(200,{status:"removed"});
  }
  if(body.action!=="upload"||body.consent!==true)return json(400,{status:"invalid"});
  const b=body.image,m=body.mime;
  if(!["image/png","image/jpeg"].includes(m)||typeof b!=="string"||b.length<16||b.length>320000||!/^[A-Za-z0-9+/]+={0,2}$/.test(b))return json(400,{status:"bad_image"});
  let bytes:string;try{bytes=atob(b);}catch{return json(400,{status:"bad_image"});}
  if((m==="image/png"&&!bytes.startsWith("\x89PNG\r\n\x1a\n"))||(m==="image/jpeg"&&!bytes.startsWith("\xff\xd8\xff")))return json(400,{status:"bad_image"});
  const {error}=await table().upsert({mentor_id:mentor.id,cohort_code:cohort,image_mime:m,image_base64:b,received_at:new Date().toISOString(),expires_at:new Date(Date.now()+30*864e5).toISOString()});
  return error?json(503,{status:"unavailable"}):json(200,{status:"uploaded"});
 }catch{return json(503,{status:"unavailable"});}
});
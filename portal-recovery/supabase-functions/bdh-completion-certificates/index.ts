import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import { PDFDocument, StandardFonts, rgb } from "npm:pdf-lib@1.17.1";
import QRCode from "npm:qrcode@1.5.4";
const origin = "https://institute.deemarineanalytics.ca";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {auth:{persistSession:false,autoRefreshToken:false}});
const headers = {"Cache-Control":"private, no-store, max-age=0","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, nofollow, noarchive","Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"};
const json = (status:number, data:object) => new Response(JSON.stringify(data),{status,headers:{...headers,"Content-Type":"application/json"}});
const sha = async (s:string) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))).map(n=>n.toString(16).padStart(2,"0")).join("");
async function pdf(row:{holder_name:string;cohort:string;issued_on:string;verification_code:string}) {
 const d=await PDFDocument.create(), p=d.addPage([842,595]);
 d.setTitle("BlueData Hub | Certificate of Completion");
 d.setAuthor("DeeMarine Analytics");
 const bold=await d.embedFont(StandardFonts.HelveticaBold), regular=await d.embedFont(StandardFonts.Helvetica), serif=await d.embedFont(StandardFonts.TimesRomanBold);
 const ink=rgb(.035,.105,.2), blue=rgb(.05,.32,.56), gold=rgb(.67,.48,.22), muted=rgb(.26,.34,.43), paper=rgb(.985,.99,1);
 const line=(x:number,y:number,w:number,color=gold)=>p.drawLine({start:{x,y},end:{x:x+w,y},thickness:1,color});
 const center=(t:string,y:number,s:number,font=regular,color=ink)=>p.drawText(t,{x:(842-font.widthOfTextAtSize(t,s))/2,y,size:s,font,color});
 p.drawRectangle({x:0,y:0,width:842,height:595,color:paper});
 p.drawRectangle({x:0,y:576,width:842,height:19,color:ink});
 p.drawRectangle({x:27,y:27,width:788,height:532,borderColor:gold,borderWidth:1.2});
 center("DEEMARINE ANALYTICS",498,17,bold,blue);
 center("BLUEDATA HUB",460,14,bold,blue); line(382,439,78);
 center("Certificate of Completion",372,43,serif);
 center("This certifies that",321,17,regular,muted);
 const rawName=row.holder_name;
 // This cohort's confirmed names are representable in the embedded font.
 let size=41; while(serif.widthOfTextAtSize(rawName,size)>690 && size>16)size--;
 center(rawName,257,size,serif); line(184,232,474);
 center("has successfully completed BlueData Hub.",194,17,regular,muted);
 const issued=new Date(row.issued_on+"T00:00:00Z").toLocaleDateString("en-CA",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"});
 center(row.cohort+"  |  Issued "+issued,161,13,regular,blue);
 line(83,117,226,blue);
 p.drawText("Oluwadamilola Adedeji",{x:83,y:94,size:15,font:bold,color:ink});
 p.drawText("CEO, DeeMarine Analytics",{x:83,y:75,size:12,font:regular,color:muted});
 const url=origin+"/verify/#code="+row.verification_code;
 const matrix=QRCode.create(url,{errorCorrectionLevel:"M"}).modules;
 const step=1.74, x=692, y=56, total=(matrix.size+8)*step;
 p.drawRectangle({x,y,width:total,height:total,color:rgb(1,1,1)});
 for(let r=0;r<matrix.size;r++)for(let c=0;c<matrix.size;c++)if(matrix.get(r,c))p.drawRectangle({x:x+(c+4)*step,y:y+(matrix.size+3-r)*step,width:step,height:step,color:ink});
 p.drawText("Scan to verify",{x:699,y:43,size:10,font:bold,color:blue});
 p.drawText(row.verification_code,{x:360,y:77,size:10,font:regular,color:muted});
 return d.save();
}
Deno.serve(async (req) => {
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return json(405,{status:"unavailable"});
 try {
  const raw=await req.text();
  if(raw.length>1024)return json(400,{status:"unavailable"});
  const body=JSON.parse(raw);
  if(body.action==="verify"){
   const code=typeof body.code==="string"?body.code.trim().toUpperCase():"";
   if(!/^BDH-[A-F0-9]{32}$/.test(code))return json(404,{status:"not_found"});
   const {data,error}=await db.from("bdh_completion_credentials").select("cohort,issued_on,status").eq("verification_code",code).in("status",["active","withdrawn"]).maybeSingle();
   if(error)return json(503,{status:"unavailable"});
   if(!data)return json(404,{status:"not_found"});
   if(data.status==="withdrawn")return json(200,{status:"withdrawn"});
   return json(200,{status:"verified",issuer:"DeeMarine Analytics",award:"BlueData Hub Certificate of Completion",cohort:data.cohort,issued:data.issued_on});
  }
  if(body.action!=="download")return json(400,{status:"unavailable"});
  if(typeof body.token!=="string"||!/^[a-f0-9]{64}$/.test(body.token))return json(401,{status:"sign_in"});
  const {data:session,error:sErr}=await db.from("portal_participant_sessions").select("participant_id").eq("token_hash",await sha(body.token)).gt("expires_at",new Date().toISOString()).maybeSingle();
  if(sErr)return json(503,{status:"unavailable"});
  if(!session)return json(401,{status:"sign_in"});
  const id=session.participant_id;
  const [participant, access, award]=await Promise.all([
   db.from("portal_participants").select("id").eq("id",id).eq("access_status","active").eq("programme_status","active").maybeSingle(),
   db.from("portal_participant_access").select("id").eq("participant_id",id).eq("is_active",true).maybeSingle(),
   db.from("bdh_completion_credentials").select("holder_name,cohort,issued_on,verification_code").eq("participant_id",id).eq("status","active").maybeSingle()
  ]);
  if(participant.error||access.error||award.error)return json(503,{status:"unavailable"});
  if(!participant.data||!access.data)return json(403,{status:"sign_in"});
  if(!award.data)return json(404,{status:"not_ready"});
  const data=await pdf(award.data);
  return new Response(data as unknown as BodyInit,{status:200,headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":"attachment; filename=BlueData_Hub_Certificate.pdf"}});
 } catch(err){ return json(503,{status:"unavailable"}); }
});
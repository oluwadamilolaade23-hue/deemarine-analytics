(() => {
 const endpoint="https://qyhlicrdbegvnswsvoko.supabase.co/functions/v1/bdh-mentor-signature-intake";
 const key="sb-qyhlicrdbegvnswsvoko-auth-token";
 const login=document.getElementById("login"), intake=document.getElementById("intake"), note=document.getElementById("status"), form=document.getElementById("upload"), remove=document.getElementById("remove"), department=document.getElementById("department");
 const input=document.getElementById("signature"), consent=document.getElementById("consent");
 const set=t=>{note.textContent=t;};
 const session=()=>{try{return JSON.parse(localStorage.getItem(key)||"null");}catch{return null;}};
 async function call(action,payload={}) {
   const token=session()?.access_token;
   if(!token)return {status:"sign_in"};
   const r=await fetch(endpoint,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+token},body:JSON.stringify({action,...payload}),credentials:"omit",cache:"no-store"});
   return r.json();
 }
 async function init(){
  try{
   const r=await call("view");
   if(r.status==="ready"){login.hidden=true;intake.hidden=false;department.textContent=r.group;remove.hidden=!r.uploaded;set(r.uploaded?"A private signature draft is on file. It has not been applied to a transcript.":"No signature draft is on file.");}
   else if(r.status==="not_assigned"){set("This account is not an assigned Cohort 1 signer. Use the link to sign in with your mentor account or check with DeeMarine.");}
   else if(r.status==="sign_in"){set("Please sign in to continue.");}
   else set("The upload service is unavailable. Try again shortly.");
  }catch{set("Could not verify access. Refresh to try again.");}
 }
 async function cleanImage(file){
   if(!file||!["image/png","image/jpeg"].includes(file.type)||file.size>5*1024*1024)throw Error("Choose a PNG or JPEG smaller than 5 MB.");
   const image=await createImageBitmap(file);
   try{
    const factor=Math.min(1,900/image.width,380/image.height);
    const c=document.createElement("canvas"); c.width=Math.max(1,Math.round(image.width*factor));c.height=Math.max(1,Math.round(image.height*factor));
    const ctx=c.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(image,0,0,c.width,c.height);
    const data=c.toDataURL("image/jpeg",.88).split(",")[1];
    if(!data||data.length>320000)throw Error("Image still too large. Crop closely around the signature and try again.");
    return data;
   }finally{image.close();}
 }
 form.addEventListener("submit",async e=>{
   e.preventDefault();const submit=form.querySelector("button");submit.disabled=true;
   try{
    if(!consent.checked)return;
    set("Saving a private draft…");
    const image=await cleanImage(input.files[0]);
    const r=await call("upload",{image,mime:"image/jpeg",consent:true});
    if(r.status==="uploaded"){form.reset();remove.hidden=false;set("Signature draft saved privately. No transcript has been signed.");}
    else if(r.status==="sign_in"){set("Your session has expired. Sign in again and return here.");}
    else set("The draft was not saved. Check the image and try again.");
   }catch(err){set(err?.message||"Could not save the image.");}
   finally{submit.disabled=false;}
 });
 remove.addEventListener("click",async()=>{
   remove.disabled=true;
   try{const r=await call("remove");if(r.status==="removed"){remove.hidden=true;set("Your signature draft was removed.");}else set("Could not remove the draft. Try again.");}
   catch{set("Could not remove the draft. Try again.");}finally{remove.disabled=false;}
 });
 init();
})();
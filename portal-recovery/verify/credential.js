const form=document.querySelector('#verify'),input=document.querySelector('#code'),result=document.querySelector('#result'),heading=document.querySelector('#status'),detail=document.querySelector('#detail'),fields=document.querySelector('#fields'),button=form.querySelector('button');
function display(title,desc,data={}){heading.textContent=title;detail.textContent=desc;fields.replaceChildren();for(const [key,value] of Object.entries(data)){if(!value)continue;const term=document.createElement('dt'),definition=document.createElement('dd');term.textContent=key;definition.textContent=value;fields.append(term,definition);}result.hidden=false;}
async function verify(){
 const code=input.value.trim().toUpperCase(); if(!/^BDH-[A-F0-9]{32}$/.test(code)){display('Check the code','Enter the full verification code printed beside the QR.');return;}
 button.disabled=true;display('Checking…','Contacting the DeeMarine credential register.');
 try{
  const res=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code}),cache:'no-store',credentials:'omit'});
  const d=await res.json();
  if(res.ok&&d.status==='verified')display('Verified certificate','This record matches a certificate issued by DeeMarine Analytics.',{'Certificate holder':d.holder,'Issuer':d.issuer,'Award':d.award,'Cohort':d.cohort,'Issue date':d.issued});
  else if(res.ok&&d.status==='withdrawn')display('Certificate withdrawn','DeeMarine Analytics no longer considers this certificate valid.');
  else if(res.status===404&&d.status==='not_found')display('Certificate not found','Check the printed code or scan the QR again.');
  else display('Verification unavailable','Please try again later.');
 }catch{display('Verification unavailable','Please try again later.');}finally{button.disabled=false;}
}
form.addEventListener('submit',e=>{e.preventDefault();verify();});
const fromQr=new URLSearchParams(location.hash.slice(1)).get('code');
if(fromQr){history.replaceState(null,'',location.pathname);input.value=fromQr;verify();}

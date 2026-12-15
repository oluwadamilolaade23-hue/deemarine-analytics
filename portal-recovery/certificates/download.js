(() => {
 const page = document.getElementById('certificate-ready');
 const token = () => { try {return localStorage.getItem('bdh_session_token') || ''; } catch {return '';} };
 const signedIn = () => /^[a-f0-9]{64}$/.test(token());
 if (!page) {
   const nav=document.getElementById('bdh-certificate-nav');
   if(nav){
    const update=()=>{nav.hidden=!signedIn();};
    update();
    window.addEventListener('storage',update);
    window.addEventListener('hashchange',update);
    window.setInterval(update,1500);
   }
   return;
 }
 if(!signedIn())return;
 page.hidden=false;
 document.getElementById('session-required').hidden=true;
 const button=document.getElementById('download-certificate');
 const status=document.getElementById('certificate-status');
 button.addEventListener('click',async()=>{
   if(!signedIn()){status.textContent='Please sign in again through the Fellows portal.';return;}
   status.textContent='Preparing your PDF…';button.disabled=true;
   try {
    const res=await fetch('https://qyhlicrdbegvnswsvoko.supabase.co/functions/v1/bdh-completion-certificates',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'download',token:token()}),credentials:'omit',cache:'no-store'});
    if(res.status===401||res.status===403){status.textContent='Your session has ended. Sign in again through the Fellows portal.';return;}
    if(res.status===404){status.textContent='A certificate isn’t available for this account yet.';return;}
    if(!res.ok||!res.headers.get('content-type')?.startsWith('application/pdf'))throw Error();
    const url=URL.createObjectURL(await res.blob());
    const a=document.createElement('a');a.href=url;a.download='BlueData_Hub_Certificate.pdf';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    status.textContent='Your PDF is ready.';
   }catch{status.textContent='Could not download the certificate. Please try again.';}
   finally{button.disabled=false;}
 });
})();
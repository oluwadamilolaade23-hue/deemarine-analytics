(() => {
 const page = document.getElementById('certificate-ready');
 const token = () => { try {return localStorage.getItem('bdh_session_token') || ''; } catch {return '';} };
 const signedIn = () => /^[a-f0-9]{64}$/.test(token());
 if (!page) {
   const nav = document.getElementById('bdh-certificate-nav');
   const root = document.getElementById('root');
   const id = 'bdh-certificate-header-link';
   const update = () => {
     const fellowPage = /^\/fellow\//.test(location.pathname);
     const header = fellowPage ? root?.querySelector('main > header') : null;
     const host = header?.querySelector('a[href="/fellow/announcements"]')?.parentElement;
     const visible = signedIn() && fellowPage;
     const current = document.getElementById(id);
     if (!visible || !host) current?.remove();
     if (visible && host && !current) {
       const link = document.createElement('a');
       link.id = id;
       link.href = '/certificates/';
       link.textContent = 'My Certificate';
       link.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;min-height:44px;white-space:nowrap;padding:0 9px;border-radius:8px;background:#0a2341;color:#fff;font-size:12px;font-weight:700;text-decoration:none';
       host.prepend(link);
     }
     if (nav) nav.hidden = !(visible && !host);
   };
   if (root) new MutationObserver(update).observe(root,{childList:true,subtree:true});
   window.addEventListener('storage',update);
   window.addEventListener('popstate',update);
   window.addEventListener('pageshow',update);
   window.setInterval(update,1000);
   update();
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
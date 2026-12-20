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

(() => {
 const ready=document.getElementById('certificate-ready');
 if (!ready || ready.hidden) return;
 const readToken=()=>{try{return localStorage.getItem('bdh_session_token')||'';}catch{return '';}};
 const token=readToken();
 if(!/^[a-f0-9]{64}$/.test(token)) return;
 const endpoint='https://qyhlicrdbegvnswsvoko.supabase.co/functions/v1/bdh-recognition-badges';
 const ask=(action)=>fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token:readToken()}),credentials:'omit',cache:'no-store'});
 ask('status').then(async (r)=>{
  if(!r.ok || readToken()!==token) return;
  const award=await r.json();
  if(award.status!=='available'||typeof award.title!=='string'||readToken()!==token) return;
  const section=document.createElement('section');section.className='card';section.id='my-recognition-badge';
  const heading=document.createElement('h2');heading.textContent=award.kind==='ambassador'?'Brand Ambassador Recognition':'Special Recognition Badge';
  const title=document.createElement('p');title.textContent=award.title;
  const button=document.createElement('button');button.type='button';button.textContent='Download badge PNG';
  const status=document.createElement('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  section.append(heading,title,button,status);
  ready.closest('section').after(section);
  button.addEventListener('click',async()=>{
   if(readToken()!==token){status.textContent='Please sign in again and reopen this page.';return;}
   button.disabled=true;status.textContent='Preparing your badge…';
   try{
    const result=await ask('download');
    if(readToken()!==token) throw Error();
    if(result.status===401){status.textContent='Please sign in again and reopen this page.';return;}
    if(!result.ok||!result.headers.get('content-type')?.startsWith('image/png')) throw Error();
    const url=URL.createObjectURL(await result.blob());
    if(readToken()!==token){URL.revokeObjectURL(url);throw Error();}
    const link=document.createElement('a');link.href=url;link.download=award.kind==='ambassador'?'DeeMarine_Brand_Ambassador_Badge.png':'BlueData_Hub_Recognition_Badge.png';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    status.textContent='Your badge is ready.';
   }catch{status.textContent='Could not download the badge. Refresh and try again.';}
   finally{button.disabled=false;}
  });
 }).catch(()=>{});
})();

(() => {
  const ready = document.getElementById('certificate-ready');
  if (!ready || ready.hidden) return;
  const token = () => {
    try { return localStorage.getItem('bdh_session_token') || ''; } catch { return ''; }
  };
  const openedWith = token();
  if (!/^[a-f0-9]{64}$/.test(openedWith)) return;
  const endpoint = 'https://qyhlicrdbegvnswsvoko.supabase.co/functions/v1/bdh-signed-transcripts';
  const request = (action) => fetch(endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, token: openedWith }), credentials: 'omit', cache: 'no-store',
  });
  request('status').then(async (response) => {
    if (!response.ok || token() !== openedWith) return;
    const result = await response.json();
    if (result.status !== 'available' || token() !== openedWith) return;
    const section = document.createElement('section');
    section.className = 'card';
    section.id = 'my-transcript';
    const title = document.createElement('h2');
    title.textContent = 'Program Transcript';
    const description = document.createElement('p');
    description.textContent = 'Download your mentor-signed BlueData Hub Cohort 1 transcript.';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Download transcript PDF';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    section.append(title, description, button, status);
    ready.closest('section').after(section);
    button.addEventListener('click', async () => {
      if (token() !== openedWith) {
        status.textContent = 'Please sign in again and reopen this page.';
        return;
      }
      button.disabled = true;
      status.textContent = 'Preparing your transcript…';
      try {
        const pdf = await request('download');
        if ([401, 403].includes(pdf.status) || token() !== openedWith) {
          status.textContent = 'Please sign in again and reopen this page.';
          return;
        }
        if (!pdf.ok || !pdf.headers.get('content-type')?.startsWith('application/pdf')) throw Error();
        const blob = await pdf.blob();
        if (token() !== openedWith) throw Error();
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'BlueData_Hub_Transcript.pdf';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        status.textContent = 'Your transcript is ready.';
      } catch {
        status.textContent = 'Could not download the transcript. Refresh and try again.';
      } finally {
        button.disabled = false;
      }
    });
  }).catch(() => {});
})();

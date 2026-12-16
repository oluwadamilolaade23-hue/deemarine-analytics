import { createHash } from 'node:crypto';
const digest = (value) => createHash('sha256').update(value).digest('hex');
export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return res.status(405).json({status:'unavailable'}); }
  const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';
  if (!/^BDH-[A-F0-9]{32}$/.test(code)) return res.status(404).json({status:'not_found'});
  try {
    const live = await fetch('https://qyhlicrdbegvnswsvoko.supabase.co/functions/v1/bdh-completion-certificates',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'verify',code}),signal:AbortSignal.timeout(5000)});
    const checked = await live.json();
    if (live.status===200 && checked.status==='verified') return res.status(200).json({status:'verified',issuer:'DeeMarine Analytics',award:'BlueData Hub Certificate of Completion',cohort:checked.cohort,issued:checked.issued});
    if (live.status===200 && checked.status==='withdrawn') return res.status(200).json({status:'withdrawn'});
    if (live.status!==404 || checked.status!=='not_found') return res.status(503).json({status:'unavailable'});
    if (!process.env.BDH_CREDENTIAL_RECORDS) return res.status(404).json({status:'not_found'});
    const records = JSON.parse(process.env.BDH_CREDENTIAL_RECORDS);
    if (!Array.isArray(records)) return res.status(503).json({status:'unavailable'});
    const item = records.find(row=>row && row.hash===digest(code));
    if (!item || !['active','withdrawn'].includes(item.status)) return res.status(404).json({status:'not_found'});
    if (item.status==='withdrawn') return res.status(200).json({status:'withdrawn'});
    if (typeof item.cohort!=='string' || typeof item.issued!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.issued)) return res.status(503).json({status:'unavailable'});
    const result = {status:'verified', issuer:'DeeMarine Analytics', award:'BlueData Hub Certificate of Completion', cohort:item.cohort, issued:item.issued};
    if (item.showHolder===true && typeof item.holder==='string' && item.holder) result.holder=item.holder;
    return res.status(200).json(result);
  } catch { return res.status(503).json({status:'unavailable'}); }
}

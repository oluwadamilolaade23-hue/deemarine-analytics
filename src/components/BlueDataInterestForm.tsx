import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { CheckCircle, ArrowRight, ClipboardCheck } from "lucide-react";

export const membershipTrackNames = ["Explorer", "Analyst", "Professional", "Research", "Industry"] as const;
export type MembershipTrack = typeof membershipTrackNames[number];
const labs = [
  "Fleet Performance & Reliability",
  "Energy & Decarbonization",
  "Port & Supply Chain Intelligence",
  "Other / future project lab",
];
const availabilityOptions = ["Weekdays (North American time)", "Weekdays (UK/European time)", "Weekends", "Flexible / discuss with team"];
const initial = {full_name:"",email:"",country:"",current_role:"",track:"",preferred_lab:"",experience:"",portfolio_url:"",motivation:"",availability:"",consent:false,website:""};
export function BlueDataInterestForm({ selectedTrack, onTrackChange }: { selectedTrack?: MembershipTrack; onTrackChange: (track: MembershipTrack | undefined) => void }) {
  const [field, setField] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [reference, setReference] = useState("");
  const track = selectedTrack || "";
  const change = (key: keyof typeof initial, value: string | boolean) => setField(prev => ({...prev,[key]:value}));
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || reference) return;
    setNotice("");
    if (!field.consent || !track || !field.full_name.trim() || !field.country.trim() || !field.current_role.trim() || !field.experience.trim() || !field.motivation.trim() || !field.preferred_lab || !field.availability) {
      setNotice("Please complete the required fields and select consent.");
      return;
    }
    if (field.website) { setNotice("We could not process your request. Please contact info@deemarineanalytics.ca."); return; }
    if (!isSupabaseConfigured) { setNotice("The application service is temporarily unavailable. Please try again later."); return; }
    setBusy(true);
    const ref = "BDH-2027-" + crypto.randomUUID().replace(/-/g, "").slice(0,12).toUpperCase();
    try {
      // No select() or returning: public visitors may submit, never read application records.
      const {error} = await supabase.from("bluedata_hub_2027_interests").insert({
        application_reference:ref,
        full_name:field.full_name.trim(),
        email:field.email.trim().toLowerCase(),
        country:field.country.trim(),
        role_description:field.current_role.trim(),
        track, preferred_lab:field.preferred_lab,
        experience:field.experience.trim(),
        portfolio_url:field.portfolio_url.trim() || null,
        motivation:field.motivation.trim(),
        availability:field.availability,
        consent:field.consent,
      });
      if (error) throw error;
      setReference(ref);
      setField(initial);
    } catch {
      setNotice("We could not confirm your submission. Please try again later or contact info@deemarineanalytics.ca.");
    } finally { setBusy(false); }
  }
  const inputClass="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <section id="join" className="section-padding bg-[#0f2744] text-white scroll-mt-24">
      <div className="container-max">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center">
            <ClipboardCheck className="w-10 h-10 text-cyan-300 mx-auto mb-4"/>
            <p className="uppercase tracking-widest text-cyan-300 text-sm font-semibold">2027 intake</p>
            <h2 className="mt-2 text-white text-3xl md:text-4xl font-bold">Express your interest in BlueData Hub</h2>
            <p className="text-blue-100 mt-4">We are preparing a smaller, selective, project-based fellowship with a focus on collaboration across North America, the UK and Europe. Professionals from other regions are welcome to express interest.</p>
            <p className="text-blue-100 mt-3 text-sm">We will assess project fit, practical skills and availability before confirming places. Project schedules and mentor capacity will be confirmed before the cohort opens.</p>
          </div>
          <Card className="border-0 shadow-lg bg-white text-slate-900">
            <CardContent className="p-5 sm:p-8">
              {reference ? <div className="text-center py-10 space-y-3" role="status"><CheckCircle className="w-12 h-12 text-emerald-600 mx-auto"/><h3 className="text-2xl font-bold text-slate-900">Interest received</h3><p>Your reference: <strong>{reference}</strong></p><p className="text-slate-600">Keep this reference for your records. We will contact suitable applicants about next steps once the selection process begins. This is not an offer of admission or employment.</p></div> :
              <form onSubmit={submit} className="space-y-5">
                <h3 className="text-xl font-bold">Membership and project interest</h3>
                <p className="text-sm text-slate-600">Fields marked * are required. Please do not upload or share confidential employer data, IDs or certificates.</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="bdh-name">Full name *</Label><Input id="bdh-name" autoComplete="name" required maxLength={120} value={field.full_name} onChange={e=>change("full_name",e.target.value)}/></div>
                  <div><Label htmlFor="bdh-email">Email *</Label><Input id="bdh-email" type="email" autoComplete="email" required maxLength={254} value={field.email} onChange={e=>change("email",e.target.value)}/></div>
                  <div><Label htmlFor="bdh-country">Country of residence *</Label><Input id="bdh-country" autoComplete="country-name" required maxLength={100} value={field.country} onChange={e=>change("country",e.target.value)} /></div>
                  <div><Label htmlFor="bdh-role">Current role / organisation *</Label><Input id="bdh-role" required maxLength={180} value={field.current_role} onChange={e=>change("current_role",e.target.value)} /></div>
                  <div><Label htmlFor="bdh-track">Membership track *</Label><select id="bdh-track" required className={inputClass} value={track} onChange={e=>onTrackChange((e.target.value || undefined) as MembershipTrack | undefined)}><option value="">Choose a track</option>{membershipTrackNames.map(x=><option key={x}>{x}</option>)}</select></div>
                  <div><Label htmlFor="bdh-lab">Preferred project lab *</Label><select id="bdh-lab" required className={inputClass} value={field.preferred_lab} onChange={e=>change("preferred_lab",e.target.value)}><option value="">Choose a lab</option>{labs.map(x=><option key={x}>{x}</option>)}</select></div>
                </div>
                <div><Label htmlFor="bdh-availability">Preferred availability *</Label><select id="bdh-availability" className={inputClass} required value={field.availability} onChange={e=>change("availability",e.target.value)}><option value="">Choose availability</option>{availabilityOptions.map(x=><option key={x}>{x}</option>)}</select></div>
                <div><Label htmlFor="bdh-experience">Skills and experience *</Label><Textarea id="bdh-experience" required maxLength={2000} rows={4} value={field.experience} onChange={e=>change("experience",e.target.value)} placeholder="Share relevant maritime, analytics, teaching, research or industry experience."/></div>
                <div><Label htmlFor="bdh-portfolio">LinkedIn or portfolio (optional)</Label><Input id="bdh-portfolio" type="url" maxLength={500} value={field.portfolio_url} onChange={e=>change("portfolio_url",e.target.value)} placeholder="https://..."/></div>
                <div><Label htmlFor="bdh-motivation">What would you like to contribute or achieve? *</Label><Textarea id="bdh-motivation" required maxLength={2000} rows={4} value={field.motivation} onChange={e=>change("motivation",e.target.value)}/></div>
                <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={field.website} onChange={e=>change("website",e.target.value)}/></div>
                <label className="flex items-start gap-3 text-sm leading-relaxed"><input type="checkbox" required checked={field.consent} onChange={e=>change("consent",e.target.checked)} className="mt-1"/><span>I consent to DeeMarine Analytics using the information I have provided to review my interest and contact me about BlueData Hub. My details will only be used for this purpose and handled by authorised reviewers. For access, correction or removal requests, contact info@deemarineanalytics.ca. *</span></label>
                <div className="rounded-md bg-blue-50 text-blue-900 p-3 text-sm">This is an expression of interest. Admission, projects, certificates, employment, payment and publications are not guaranteed. Structured paid courses are offered separately through DMA Institute.</div>
                {notice && <p role="alert" className="text-red-700 text-sm font-medium">{notice}</p>}
                <Button type="submit" disabled={busy} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">{busy?"Submitting…":"Submit expression of interest"}<ArrowRight className="w-4 h-4 ml-2"/></Button>
              </form>}
            </CardContent>
          </Card>
          <p className="text-center text-blue-100 text-sm">Already a Fellow? <a className="font-bold underline" href="https://institute.deemarineanalytics.ca/portal">Go to the existing portal.</a></p>
        </div>
      </div>
    </section>
  );
}


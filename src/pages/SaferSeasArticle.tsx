import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Database, Download, ExternalLink, Search, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { saferSeasContent as p } from "./saferSeasContent";

export const saferSeasSlug = "/blog/from-data-to-safer-seas";
export const saferSeasPhoto = "/knowledge-insights/safer-seas-ship.jpg";
export const saferSeasPortrait = "/knowledge-insights/tochukwu-obasi.jpg";
const bridge = "/knowledge-insights/safer-seas-bridge.jpg";
const imo = "https://www.imo.org/en/ourwork/iiis/pages/casualty.aspx";
const vdr = "https://www.imo.org/en/ourwork/safety/pages/vdr.aspx";
const steps = [
  { letter:"A", title:"Acquire", label:"Reliable evidence", desc:"Collect, preserve and validate records.", items:["AIS and radar","Machinery logs","Witness accounts"], icon:Database },
  { letter:"B", title:"Build", label:"Evidence-based understanding", desc:"Reconstruct the event and assess safeguards.", items:["Align timestamps","Cross-check records","Examine barriers"], icon:Search },
  { letter:"C", title:"Conclude", label:"Measurable safety actions", desc:"Translate findings into safer operations.", items:["Assign actions","Monitor effectiveness","Share lessons"], icon:ClipboardCheck }
];

function EvidencePhoto({src,alt,credit,link,description}:{src:string;alt:string;credit:string;link:string;description:string}){
  return <figure className="my-10 overflow-hidden rounded-2xl bg-slate-100 print:break-inside-avoid">
    <img src={src} alt={alt} loading="lazy" className="h-auto max-h-[410px] w-full object-cover"/>
    <figcaption className="px-4 py-3 text-xs leading-5 text-slate-600">Documentary photograph: <a className="underline hover:text-blue-700" href={link} target="_blank" rel="noopener noreferrer">{credit}</a>. {description}</figcaption>
  </figure>;
}
function Framework(){
  return <figure className="my-10 rounded-2xl border border-slate-200 bg-[#f1f6fb] p-5 sm:p-7 print:break-inside-avoid">
    <figcaption className="mb-5">
      <p className="text-xs font-bold uppercase tracking-widest text-cyan-800">Investigation to prevention</p>
      <h2 className="mt-2 text-2xl font-bold text-[#102B4F]">The ABC framework</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Three stages for turning reliable evidence into meaningful safety improvements.</p>
    </figcaption>
    <ol className="grid gap-3 sm:grid-cols-3">
      {steps.map(({letter,title,label,desc,items,icon:Icon})=><li key={letter} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between text-cyan-800"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#102B4F] text-xl font-bold text-white">{letter}</span><Icon size={23} aria-hidden="true"/></div>
        <h3 className="mt-4 text-xl font-bold text-[#102B4F]">{title}</h3><p className="mt-1 text-sm font-semibold text-cyan-800">{label}</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{desc}</p>
        <ul className="mt-3 space-y-2 text-xs text-slate-600">{items.map(item=><li key={item} className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 flex-none text-cyan-700" aria-hidden="true"/>{item}</li>)}</ul>
      </li>)}
    </ol>
    <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#102B4F] p-4 text-white"><ShieldCheck size={25} className="flex-none text-cyan-300" aria-hidden="true"/><span className="text-sm font-semibold">Outcome: prevention through verified findings and measurable action.</span></div>
    <p className="mt-3 text-xs leading-5 text-slate-500">Explanatory framework, not a substitute for the applicable investigation standards.</p>
  </figure>;
}
export default function SaferSeasArticle(){
  return <article className="bg-white">
    <header className="bg-[#0b2039] text-white">
      <div className="container-max px-5 py-7 md:py-10"><Link to="/blog" className="inline-flex items-center gap-2 text-sm text-blue-200 hover:text-white"><ArrowLeft size={16}/> All Knowledge Insight Articles</Link></div>
      <div className="container-max grid gap-8 px-5 pb-12 md:grid-cols-2 md:items-center md:pb-20">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-200">Expert Knowledge Insights · Maritime Safety &amp; Risk Analytics</div>
          <h1 className="mb-5 max-w-2xl text-4xl font-bold leading-tight text-white md:text-5xl">{p[0]}</h1>
          <p className="mb-7 max-w-xl text-lg leading-7 text-slate-300">{p[1]}</p>
          <div className="flex items-center gap-4"><img src={saferSeasPortrait} alt="Portrait of Engr. Tochukwu Obasi" className="h-20 w-20 flex-none rounded-full border-2 border-cyan-300 object-cover shadow-lg"/><div><p className="text-lg font-semibold text-slate-100">Engr. Tochukwu Obasi</p><p className="mt-1 text-sm text-slate-300">Maritime Safety &amp; Risk Analytics · Expert Knowledge Insights contributor</p></div></div>
          <div className="mt-7 flex flex-wrap gap-3 print:hidden"><button onClick={()=>window.print()} className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"><Download size={18}/> Save article as PDF</button><button onClick={()=>navigator.clipboard?.writeText(window.location.href)} className="rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10">Copy article link</button></div>
        </div>
        <figure><img className="h-72 w-full rounded-2xl object-cover shadow-2xl md:h-[430px]" src={saferSeasPhoto} alt="Documentary aerial photograph of a cargo vessel underway"/><figcaption className="mt-3 text-xs text-slate-300">Photograph: <a className="underline" href="https://www.pexels.com/photo/an-aerial-shot-of-a-cargo-ship-11820859/" target="_blank" rel="noopener noreferrer">Robert So / Pexels</a>. Illustrative; no specific accident is depicted.</figcaption></figure>
      </div>
    </header>
    <div className="container-max grid gap-12 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:py-20">
      <div className="max-w-3xl space-y-7 text-[17px] leading-[1.95] text-slate-800">
        <div className="border-l-4 border-cyan-600 bg-slate-50 px-6 py-5 text-slate-700"><p className="font-semibold text-slate-900">Learning from evidence</p><p className="mt-2 text-sm leading-7">Safety investigations turn operational records and professional judgement into lessons that can reduce future risk.</p></div>
        <p>{p[2]}</p><p>The purpose of a marine safety investigation is to learn from the event and reduce future risk, rather than determine blame or legal liability. This principle is central to the International Maritime Organization’s (IMO) <a className="font-semibold text-blue-700 underline" href={imo} target="_blank" rel="noopener noreferrer">Casualty Investigation Code</a>.</p><p>{p[4]}</p>
        <Framework/>
        {[5,7,9].map(i=><section key={i}><h2 className="mb-3 text-2xl font-bold text-[#102B4F]">{p[i]}</h2><p>{p[i+1]}</p></section>)}
        <EvidencePhoto src={bridge} alt="Actual merchant vessel navigation bridge with electronic navigation displays and controls" credit="NTSB / Wikimedia Commons (public domain)" link="https://commons.wikimedia.org/wiki/File:Conti_Peridot_bridge.jpg" description="A merchant vessel navigation bridge illustrating the equipment discussed; not the hypothetical case."/>
        <section><h2 className="mb-3 text-2xl font-bold text-[#102B4F]">{p[11]}</h2>
          <p>Consider a hypothetical collision in restricted visibility. Automatic Identification System (AIS) and radar information may help reconstruct vessel movements, while <a className="font-semibold text-blue-700 underline" href={vdr} target="_blank" rel="noopener noreferrer">Voyage Data Recorder (VDR) records</a> may capture relevant bridge communications, equipment information and aspects of vessel control. Weather data can provide environmental context, while work and rest records may help investigators examine whether fatigue could have been a contributing factor.</p>
          <div className="my-7 overflow-hidden rounded-xl border border-slate-200"><p className="bg-[#102B4F] px-5 py-3 text-sm font-bold text-white">Illustrative evidence map</p><dl className="divide-y divide-slate-200 text-sm leading-6">{[["AIS and radar","Vessel movements"],["VDR","Bridge communications and equipment records"],["Weather","Environmental context"],["Work and rest records","Possible fatigue-related factors"]].map(([a,b])=><div key={a} className="grid gap-1 bg-slate-50 px-5 py-3 sm:grid-cols-2"><dt className="font-semibold text-slate-900">{a}</dt><dd className="text-slate-600">{b}</dd></div>)}</dl></div>
          <p>{p[13]}</p></section>
        <section><h2 className="mb-3 text-2xl font-bold text-[#102B4F]">{p[14]}</h2><p>{p[15]}</p><p className="mt-6 border-l-4 border-cyan-600 bg-slate-50 px-6 py-4 font-semibold text-slate-900">{p[16]}</p></section>
        <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-8"><img src={saferSeasPortrait} alt="Engr. Tochukwu Obasi" loading="lazy" className="h-28 w-28 flex-none rounded-2xl object-cover shadow-sm"/><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-cyan-700">Meet the author</p><h2 className="text-xl font-bold text-slate-900">Engr. Tochukwu Obasi</h2><p className="mt-2 text-base leading-7 text-slate-700">Contributor to DeeMarine Analytics’ Expert Knowledge Insights series in Maritime Safety &amp; Risk Analytics.</p></div></section>
        <section className="rounded-2xl bg-[#0e2e50] p-7 text-white print:hidden"><h2 className="text-2xl font-bold text-white">Explore more maritime knowledge</h2><p className="my-3 text-slate-200">Read specialist perspectives on safety, fleet reliability, ports, and data-driven decisions.</p><Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-cyan-200 hover:text-white">Explore Knowledge Insight Articles <ArrowRight size={16}/></Link></section>
        <p className="text-xs leading-6 text-slate-500">Photography credited above. Illustrations are explanatory; no incident outcome is asserted. Article edited for clarity and accessibility.</p>
      </div>
      <aside className="hidden lg:block print:hidden"><div className="sticky top-28 rounded-2xl border border-slate-200 p-6"><div className="flex items-center gap-2 text-cyan-700"><ShieldCheck size={18}/><span className="text-sm font-semibold uppercase tracking-wide">Knowledge area</span></div><h2 className="mt-3 text-xl font-bold text-slate-900">Maritime Safety &amp; Risk Analytics</h2><p className="mt-4 text-sm leading-6 text-slate-600">Evidence integrity · Incident investigation · Risk analysis · Preventive action</p><div className="my-5 border-t border-slate-200"/><p className="text-xs text-slate-500">Expert Knowledge Insights series</p><Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline" to="/maritime-intelligence">Maritime Intelligence <ExternalLink size={14}/></Link></div></aside>
    </div>
  </article>;
}

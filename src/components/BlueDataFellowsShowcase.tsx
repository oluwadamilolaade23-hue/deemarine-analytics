import { useState } from "react";
import { ArrowUpRight, BarChart3, CalendarDays, Clock3, Gauge, Leaf, Play, ShieldCheck, Users, Wrench } from "lucide-react";

const recording = "https://drive.google.com/file/d/1Jp3bWXVQop-4bOzJX-lYqvtJktrh0CZ_/view";
const recordingPreview = "https://drive.google.com/file/d/1Jp3bWXVQop-4bOzJX-lYqvtJktrh0CZ_/preview";
const companyRecap = "https://ca.linkedin.com/company/deemarine-analytics";
const fellowReflection = "https://ca.linkedin.com/in/oluwadamilolaa";

const work = [
  {
    icon: Gauge,
    field: "Port & Supply Chain Intelligence",
    title: "Measuring vessel turnaround",
    question: "When is a port call actually delayed?",
    takeaway: "Fellows compared delays against each port's own benchmark, rather than treating every port as if it operated under identical conditions.",
    tags: ["Port operations", "Benchmarking", "Dashboards"],
    accent: "bg-sky-100 text-sky-800",
    source: companyRecap,
    sourceLabel: "Company showcase recap",
  },
  {
    icon: Wrench,
    field: "Fleet Performance & Reliability",
    title: "Machinery failure and vessel reliability",
    question: "How can incident records inform maintenance priorities?",
    takeaway: "Fellows examined machinery failure and emergency towing events to understand operational reliability challenges.",
    tags: ["Machinery", "Reliability", "Incident analysis"],
    accent: "bg-blue-100 text-blue-800",
    source: companyRecap,
    sourceLabel: "Company showcase recap",
  },
  {
    icon: Leaf,
    field: "Energy & Decarbonization Analytics",
    title: "Comparing fleet emissions",
    question: "How can different vessel types be compared fairly?",
    takeaway: "Fellows explored emissions comparisons that account for differences between vessel types, instead of relying on an isolated total.",
    tags: ["Emissions", "Fleet comparison", "Sustainability"],
    accent: "bg-emerald-100 text-emerald-800",
    source: companyRecap,
    sourceLabel: "Company showcase recap",
  },
  {
    icon: ShieldCheck,
    field: "Maritime Safety & Risk Analytics",
    title: "Looking beyond incident counts",
    question: "Does a higher number of reported incidents always mean more risk?",
    takeaway: "A Fellow's public capstone reflection highlighted the importance of data quality, operational exposure and reporting practices when interpreting safety patterns.",
    tags: ["Safety KPIs", "Data quality", "Risk analysis"],
    accent: "bg-violet-100 text-violet-800",
    source: fellowReflection,
    sourceLabel: "Public capstone reflection reshared by our founder",
  },
];

export function BlueDataFellowsShowcase() {
  const [showRecording, setShowRecording] = useState(false);
  return (
    <section id="project-showcase" className="section-padding bg-slate-50 scroll-mt-24">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <BarChart3 className="h-4 w-4" aria-hidden="true" /> Cohort 1 · 2026
            </span>
            <h2 className="mt-4 text-slate-900">From learning to real maritime project work</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Explore our first Fellows' capstone showcase: maritime knowledge, analytical thinking and mentor feedback brought together to investigate operational questions.
            </p>
          </div>
          <a href={companyRecap} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
            Read the public cohort recap <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-3xl overflow-hidden bg-[#0f2744] shadow-xl">
          <div className="grid lg:grid-cols-[1fr_1.05fr]">
            <div className="p-6 md:p-10 text-white">
              <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> 12 December 2026
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-bold leading-tight text-white">
                Final Project Showcase
              </h3>
              <p className="mt-4 leading-relaxed text-slate-200">
                Watch the original recorded presentations, hear the Fellows explain their analyses, and see the questions and feedback from our industry guests.
              </p>
              <dl className="grid grid-cols-2 gap-3 mt-6">
                <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                  <Clock3 className="h-5 w-5 text-cyan-300 mb-2" aria-hidden="true" />
                  <dt className="text-sm text-slate-200">Programme length</dt><dd className="text-xl font-bold">12 weeks</dd>
                </div>
                <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                  <Users className="h-5 w-5 text-cyan-300 mb-2" aria-hidden="true" />
                  <dt className="text-sm text-slate-200">Cohort departments</dt><dd className="text-xl font-bold">7</dd>
                </div>
              </dl>
              <p className="mt-5 text-sm text-slate-300">Original recording shared by DeeMarine Analytics.</p>
            </div>
            <div className="min-h-[300px] relative bg-slate-950 flex flex-col items-center justify-center text-white p-4 sm:p-6">
              {showRecording ? (
                <div className="w-full">
                  <iframe title="BlueData Hub Cohort 1 Final Project Showcase recording" src={recordingPreview} className="w-full aspect-video rounded-xl bg-black border border-white/10" allow="autoplay; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                  <button type="button" className="text-slate-300 hover:text-white text-xs mt-3 underline underline-offset-4" onClick={() => setShowRecording(false)}>Close embedded player</button>
                </div>
              ) : (
                <div className="w-full rounded-2xl border border-white/10 bg-slate-900 p-8 text-center relative overflow-hidden">
                  <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-cyan-600/20 blur-3xl" />
                  <div className="relative">
                    <p className="text-cyan-300 text-xs uppercase tracking-[.2em] font-semibold">Original presentations</p>
                    <button type="button" className="mx-auto mt-5 mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-slate-950 hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 transition-colors" aria-label="Load the original showcase recording" onClick={() => setShowRecording(true)}>
                      <Play className="h-8 w-8 ml-1 fill-current" aria-hidden="true" />
                    </button>
                    <p className="font-semibold text-lg">Watch the Cohort 1 showcase</p>
                    <p className="mt-2 text-slate-300 text-sm">The Google Drive player loads only when you choose to play it.</p>
                  </div>
                </div>
              )}
              <a href={recording} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-white underline-offset-4 hover:underline">
                Open full recording in Google Drive <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 mb-6">
          <h3 className="text-slate-900 text-2xl font-bold">Featured project themes</h3>
          <p className="mt-2 text-slate-600">Summaries of actual Cohort 1 work described in the public showcase recap and capstone reflection.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {work.map((project) => {
            const Icon = project.icon;
            return (
              <article key={project.title} className="flex flex-col rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl " + project.accent}><Icon className="h-6 w-6" aria-hidden="true" /></div>
                  <p className="text-xs uppercase tracking-wide text-slate-600 font-semibold">{project.field}</p>
                </div>
                <h4 className="mt-4 text-xl font-bold text-slate-900">{project.title}</h4>
                <p className="mt-2 font-medium text-slate-800">{project.question}</p>
                <p className="mt-3 text-slate-600 leading-relaxed flex-1">{project.takeaway}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span key={tag} className="text-xs font-medium text-slate-700 rounded-full bg-slate-100 px-3 py-1">{tag}</span>)}
                </div>
                <a href={project.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:underline underline-offset-4">
                  {project.sourceLabel} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
        <p className="text-sm text-slate-500 mt-6 leading-relaxed">
          These are public summaries of fellowship learning projects, not independently validated commercial solutions. The recording is the source for the original presentations. Standalone dashboards and reports will be added when their contributors have approved public release and their data can safely be shared.
        </p>
        <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div><p className="font-semibold text-slate-900">Want to build your own project?</p><p className="mt-1 text-sm text-slate-600">Explore participation in the 2027 BlueData Hub.</p></div>
          <a href="#join" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Express interest <ArrowUpRight aria-hidden="true" className="h-4 w-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
}

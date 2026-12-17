import { useState } from "react";
import { Link } from "react-router-dom";
import { Anchor, ArrowDown, ArrowRight, Clock3, Leaf, Radio, Ship } from "lucide-react";
import { Button } from "@/components/ui/button";

const demoRequest = "/contact?subject=DeeMarine%20Navigator";
const periods = [
  { label: "Latest sample week", calls: 18, waits: [3.2, 8.4, 4.1] },
  { label: "Previous sample week", calls: 17, waits: [3.0, 5.1, 3.9] },
] as const;
const berths = ["Berth A", "Berth B", "Berth C"];

const modules = [
  { name: "GreenPort IQ", detail: "Compare port energy options, including shore power, and their operating trade-offs.", icon: Leaf },
  { name: "Smart Port IQ", detail: "See where vessels wait and compare turnaround times across berths and reporting periods.", icon: Anchor },
  { name: "Carbon IQ", detail: "Bring fuel use and estimated emissions into one view for tracking and reporting.", icon: Ship },
  { name: "Blue Analytics IQ", detail: "Follow maritime developments and identify signals that matter to your operations.", icon: Radio },
];

export default function Navigator() {
  const [period, setPeriod] = useState<0 | 1>(0);
  const selected = periods[period];

  return (
    <div>
      <section className="relative overflow-hidden bg-[#0f2744] text-white">
        <div className="container-max section-padding relative grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-200">DeeMarine Navigator • For port and fleet teams</p>
            <h1 className="mb-5 text-white">Find where vessels are waiting</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-200">See where delays are building, compare them week to week, and give your operations team a clear place to investigate.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
                <Link to="/navigator#sample-dashboard">See a sample dashboard <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-blue-300 bg-transparent text-white hover:bg-white hover:text-slate-900">
                <Link to={demoRequest}>Request a full demo</Link>
              </Button>
            </div>
          </div>
          <aside className="rounded-2xl border border-sky-300/30 bg-white/5 p-6 sm:p-8">
            <Anchor className="mb-3 h-6 w-6 text-sky-300" aria-hidden="true" />
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">One question to start</p>
            <p className="mt-2 text-xl font-semibold text-white">Which berth should we investigate first?</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">Start with one terminal and one decision. A walkthrough can show how your team could use its own approved records.</p>
          </aside>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="navigator-iqs">
        <div className="container-max">
          <h2 id="navigator-iqs" className="mb-3 text-slate-900">Four IQs, one Navigator</h2>
          <p className="mb-7 max-w-2xl text-slate-600">Explore what each IQ is designed to help you do. The interactive preview below shows Smart Port IQ only.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((module) => (
              <li key={module.name} className="rounded-xl border border-blue-100 bg-slate-50 p-5">
                <module.icon className="mb-4 h-6 w-6 text-blue-700" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-slate-900">{module.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{module.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sample-dashboard" aria-labelledby="sample-heading" className="scroll-mt-24 bg-slate-50 section-padding">
        <div className="container-max">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-700">Smart Port IQ • Public preview</p>
          <h2 id="sample-heading" className="text-slate-900">Vessel waiting time by berth</h2>
          <p className="mt-3 mb-6 text-slate-700">Fictional terminal and sample data only. No customer records or live feeds are shown.</p>
          <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7 lg:grid-cols-[1.65fr_1fr]">
            <div>
              <div role="group" aria-label="Sample reporting period" className="mb-6 flex flex-wrap gap-2">
                {periods.map((item, index) => (
                  <Button key={item.label} type="button" variant={period === index ? "default" : "outline"} aria-pressed={period === index} onClick={() => setPeriod(index === 0 ? 0 : 1)} className={period === index ? "bg-blue-700 text-white hover:bg-blue-800" : "border-slate-300 text-slate-700"}>
                    {item.label}
                  </Button>
                ))}
              </div>
              <div aria-live="polite">
                <p className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-700"><Ship className="h-4 w-4 text-blue-700" aria-hidden="true" /> <strong>{selected.calls} sample vessel calls</strong><span>· Median wait before berthing</span></p>
                <ul className="space-y-4" aria-label="Median wait in hours">
                  {berths.map((berth, index) => (
                    <li key={berth} className="grid grid-cols-[4.1rem_1fr_3.5rem] items-center gap-2 sm:gap-3">
                      <span className="text-sm font-medium text-slate-800">{berth}</span>
                      <span className="h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                        <span className={`block h-full rounded-full ${index === 1 ? "bg-blue-700" : "bg-sky-500"}`} style={{ width: `${selected.waits[index] * 10}%` }} />
                      </span>
                      <span className="text-right text-sm font-semibold tabular-nums text-slate-900">{selected.waits[index].toFixed(1)} h</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <aside aria-live="polite" className="rounded-xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
              <Clock3 className="mb-3 h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-900">Start with Berth B</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {period === 0 ? "Median wait rose from 5.1 to 8.4 hours compared with the previous sample week." : "At 5.1 hours, Berth B also had the longest median wait in the previous sample week."}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">Check berth availability and arrival timestamps before deciding why vessels waited. The dashboard flags where to look, not the cause.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-2xl bg-[#0f2744] p-6 sm:p-8 text-white">
            <h2 className="mb-3 text-white">What would you like to investigate?</h2>
            <p className="mb-5 text-slate-200">Bring one question about your port or fleet. We’ll use the walkthrough to discuss what you’d measure and what a focused pilot could cover. You don’t need to send operational data to request a demo.</p>
            <Button asChild className="bg-blue-600 text-white hover:bg-blue-700">
              <Link to={demoRequest}>Request a full demo <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl text-slate-900">Need a one-time analysis instead?</h2>
            <p className="mt-2 text-slate-600">DeeMarine Advisory can help scope a diagnostic or a custom dashboard for a specific question.</p>
            <Link to="/services" className="mt-4 inline-block font-semibold text-blue-700 underline">Explore consulting</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

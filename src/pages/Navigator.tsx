import { Link } from "react-router-dom";
import { Anchor, ArrowRight, BarChart3, Leaf, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

const capabilities = [
  { name: "Smart Port IQ", detail: "Compare vessel calls, waiting time and turnaround across reporting periods.", icon: Anchor },
  { name: "GreenPort IQ", detail: "Explore port energy use and options such as shore power.", icon: Leaf },
  { name: "Carbon IQ", detail: "Bring fuel data and estimated emissions into a consistent view.", icon: BarChart3 },
  { name: "Blue Analytics IQ", detail: "Follow maritime developments and identify signals relevant to your operations.", icon: Radio },
];

export default function Navigator() {
  return (
    <div>
      <section className="section-padding bg-[#0f2744] text-white">
        <div className="container-max">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-200">Software for port and fleet teams</p>
          <h1 className="text-white mb-5">DeeMarine Navigator</h1>
          <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">Bring operational records together so your team can track vessel turnaround, compare trends and see what needs a closer look.</p>
          <p className="mt-4 text-sm text-slate-300">Prototype available to explore. Pilot scope and data access are agreed with each organization.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              <a href="https://deemarine-navigator.vercel.app/">Explore the prototype <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-blue-300 bg-transparent text-white hover:bg-white hover:text-slate-900">
              <Link to="/contact?subject=DeeMarine%20Navigator">Discuss a pilot</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <h2 className="text-slate-900 mb-3">Four capabilities, one platform</h2>
          <p className="text-slate-600 mb-7">Start with the operational question you need to answer. These capabilities are being developed and refined through pilot feedback.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability) => (
              <article key={capability.name} className="rounded-xl border border-slate-200 bg-white p-6">
                <capability.icon className="h-6 w-6 text-blue-700 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-slate-900">{capability.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{capability.detail}</p>
              </article>
            ))}
          </div>
          <aside className="mt-10 rounded-xl border border-blue-100 bg-blue-50 p-6">
            <h2 className="text-xl text-slate-900">Need a one-time analysis instead?</h2>
            <p className="mt-2 text-slate-600">Use DeeMarine Advisory for a scoped diagnostic, custom dashboard or recommendations on what to measure.</p>
            <Link to="/services" className="mt-3 inline-block font-semibold text-blue-700 underline">Explore consulting</Link>
          </aside>
        </div>
      </section>
    </div>
  );
}

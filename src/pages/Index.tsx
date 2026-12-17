import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroAnimation from "@/components/HeroAnimation";
import {
  BarChart3,
  Ship,
  GraduationCap,
  Globe,
  Anchor,
  Leaf,
  ArrowRight,
} from "lucide-react";

const paths = [
  {
    id: "for-port-and-fleet-teams", label: "For Port & Fleet Teams", icon: Ship,
    intro: "Track performance over time or get expert help with a specific operational question.",
    offers: [
      { name: "DeeMarine Navigator", type: "Software", href: "/navigator", cta: "Explore Navigator", text: "Bring operational data into one dashboard to track vessel turnaround, fleet performance and emissions." },
      { name: "DeeMarine Advisory", type: "Consulting", href: "/services", cta: "Explore consulting", text: "Get help analysing a specific problem, building a KPI dashboard or deciding what to measure next." },
    ],
  },
  {
    id: "for-maritime-professionals", label: "For Maritime Professionals", icon: GraduationCap,
    intro: "Choose structured training or build a portfolio through a mentored team project.",
    offers: [
      { name: "DMA Institute", type: "Training", href: "/institute", cta: "Explore courses", text: "Learn maritime data analytics through structured classes, hands-on assignments and an assessed capstone." },
      { name: "BlueData Hub", type: "Fellowship", href: "/dma-bluedata-hub", cta: "Explore the fellowship", text: "Put your skills to work on a team project, get mentor feedback and present your findings to industry guests." },
    ],
  },
];

export default function Index() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0f2744] text-white">
        <div className="absolute inset-0 hero-gradient-shift" />
        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 hero-animate-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30">
                <Globe className="h-4 w-4 text-blue-400" />
                <span className="text-blue-300 text-sm font-medium">Sea to Screen</span>
              </div>
              <h1 className="text-white leading-tight">
                Maritime Decisions<br />
                <span className="text-blue-400">Powered by Data</span>
              </h1>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl">
                DeeMarine Analytics helps port and fleet teams make better use of their operations data and helps maritime professionals build practical analytics skills.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Link to="/#for-port-and-fleet-teams">For Port &amp; Fleet Teams</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-300 bg-transparent text-white hover:bg-white hover:text-slate-900">
                  <Link to="/#for-maritime-professionals">For Maritime Professionals</Link>
                </Button>
              </div>
            </div>
            <div className="hero-dashboard-fade">
              <HeroAnimation />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="find-your-path">
        <div className="container-max">
          <h2 id="find-your-path" className="text-slate-900 mb-3">Find what you need</h2>
          <p className="text-slate-600 mb-8">One DeeMarine team, four ways to work with us.</p>
          <div className="grid gap-7 lg:grid-cols-2">
            {paths.map((path) => (
              <section key={path.id} id={path.id} className="scroll-mt-24 rounded-2xl border border-blue-100 bg-slate-50 p-5 sm:p-8" aria-labelledby={path.id + "-heading"}>
                <path.icon className="mb-4 h-7 w-7 text-blue-700" aria-hidden="true" />
                <h3 id={path.id + "-heading"} className="text-xl sm:text-2xl font-bold text-slate-900">{path.label}</h3>
                <p className="mt-2 mb-5 text-slate-600">{path.intro}</p>
                <div className="grid gap-3">
                  {path.offers.map((offer) => (
                    <Card key={offer.name} className="border-slate-200 shadow-sm">
                      <CardContent className="p-5">
                        <p className="text-xs uppercase tracking-widest font-semibold text-blue-700">{offer.type}</p>
                        <h4 className="mt-1 text-lg text-slate-900">{offer.name}</h4>
                        <p className="mt-1 text-sm text-slate-600">{offer.text}</p>
                        <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline" to={offer.href}>
                          {offer.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="greenport-iq" className="scroll-mt-24 bg-slate-50 px-4 py-14 sm:px-6" aria-labelledby="research-heading">
        <div className="container-max">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-blue-100 bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700"><Leaf className="h-4 w-4" aria-hidden="true" /> Projects &amp; Research</p>
              <h2 id="research-heading" className="text-slate-900">GreenPort IQ</h2>
              <p className="mt-2 max-w-2xl text-slate-600">Our research prototype explores how ports can compare energy options and emissions at berth.</p>
            </div>
            <Button asChild variant="outline" className="shrink-0 border-blue-200 text-blue-700">
              <Link to="/projects#greenport-iq">Read about GreenPort IQ <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Maritime Intelligence */}
      <section className="section-padding bg-[#071d3b] text-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-400/10 border border-cyan-300/25 rounded-full text-cyan-200 text-sm font-medium">
                <BarChart3 className="h-4 w-4" />
                Weekly Maritime Intelligence
              </div>
              <h2 className="text-white">From maritime developments to decision intelligence.</h2>
              <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
                Follow DeeMarine's weekly intelligence across Canada, the United States, Europe and West Africa. We structure maritime news into data, verify the sources, identify risk and opportunity signals, and translate the developments into practical industry insight.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-blue-100">
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/20">Ports & Infrastructure</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/20">Trade & Logistics</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/20">Energy Transition</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/20">Safety & Security</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/20">Digitalisation</span>
              </div>
              <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white cursor-pointer">
                <Link to="/maritime-intelligence" className="flex items-center gap-2">
                  Explore Maritime Intelligence <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#0b2b56] to-[#0d4775] p-6 md:p-8 shadow-2xl">
              <div className="text-cyan-300 text-sm font-semibold mb-2">DEEMARINE INTELLIGENCE FLOW</div>
              <div className="text-2xl md:text-3xl font-bold leading-tight mb-5">NEWS → DATA → SIGNAL → IMPACT → INSIGHT → DECISION</div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Updated weekly with sourced developments, interactive filters, regional analysis, strategic themes, risk and opportunity signals, and DeeMarine's decision-intelligence brief.
              </p>
              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400">
                Original dashboard design by <span className="text-cyan-200 font-semibold">Engr. Olumide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h2 className="text-slate-900 mb-4">Ready to Transform Your Maritime Data?</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
            Let's learn, analyze and transform together. Get in touch to discuss how DeeMarine Analytics can support your organization.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="cursor-pointer">
              <Link to="/partnerships">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
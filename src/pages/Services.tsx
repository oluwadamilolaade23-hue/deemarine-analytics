import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Ship,
  Leaf,
  Anchor,
  Shield,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Maritime Data Analytics",
    description: "Transform raw maritime data into actionable business intelligence.",
    features: [
      "Fleet performance analytics",
      "Port operations analytics",
      "Voyage performance analysis",
      "Operational KPI dashboards",
      "Executive reporting",
    ],
  },
  {
    icon: Ship,
    title: "Fleet Performance & Planned & Preventive Maintenance Analytics",
    description: "Optimize fleet operations through data-driven planned and preventive maintenance strategies.",
    features: [
      "Downtime analysis",
      "Planned and preventive maintenance insights",
      "Equipment reliability tracking",
      "Maintenance KPI dashboards",
    ],
  },
  {
    icon: Leaf,
    title: "Fuel & Energy Consumption and Carbon Emissions Analytics",
    description: "Monitor and reduce environmental impact with comprehensive fuel, energy, and emissions tracking.",
    features: [
      "Fuel and energy consumption monitoring",
      "Carbon emissions tracking",
      "CII, EEXI, EEOI awareness",
      "Sustainability reporting",
    ],
  },
  {
    icon: Anchor,
    title: "Port Operations & Logistics Analytics",
    description: "Improve port operations efficiency and logistics performance with data insights.",
    features: [
      "Berth performance",
      "Cargo flow analysis",
      "Dwell time optimization",
      "Turnaround time tracking",
      "Port KPI dashboards",
    ],
  },
  {
    icon: Shield,
    title: "Maritime Cybersecurity & Intelligence Analytics",
    description: "Protect maritime operations with security intelligence and risk monitoring.",
    features: [
      "Maritime data security awareness",
      "Risk monitoring dashboards",
      "Security intelligence reporting",
      "Training for maritime security professionals",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Safety Performance Analytics",
    description: "Monitor and improve maritime safety performance with comprehensive tracking and reporting.",
    features: [
      "Safety KPI tracking",
      "Incident analysis and reporting",
      "Compliance monitoring",
      "Safety performance dashboards",
    ],
  },
];

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="section-padding bg-[#0f2744] text-white">
        <div className="container-max">
          <div className="max-w-3xl">
            <h1 className="text-white mb-6">DeeMarine Advisory</h1>
            <p className="text-slate-300 text-xl leading-relaxed">
              Project-based maritime analytics consulting for port and fleet teams. Start with one question, such as where vessels spend time waiting, and get an analysis and practical recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="space-y-8">
            {services.map((service) => (
              <Card key={service.title} className="border border-slate-200 shadow-sm overflow-hidden">
                <div className="grid md:grid-cols-3 gap-0">
                  <CardHeader className="bg-slate-50 p-8 flex flex-col justify-center">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <service.icon className="h-7 w-7 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                    <p className="text-slate-600 text-sm mt-2">{service.description}</p>
                  </CardHeader>
                  <CardContent className="md:col-span-2 p-8">
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                          <span className="text-slate-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-10" aria-labelledby="fleet-example">
        <div className="container-max rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-blue-700">Illustrative consulting engagement</p>
          <h2 id="fleet-example" className="text-xl font-bold text-slate-900">Which equipment is driving repeat downtime?</h2>
          <p className="mt-2 max-w-3xl text-slate-700">We could review a fleet’s maintenance history, isolate repeat failures or gaps in the records, and deliver a dashboard and a shortlist of priorities for the maintenance team.</p>
        </div>
      </section>

      <section className="bg-slate-50 py-10 px-4">
        <div className="container-max rounded-2xl border border-blue-100 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Need to track the same metrics every month?</h2>
          <p className="mt-2 mb-4 text-slate-600">Navigator is our software for ongoing monitoring. Advisory is project-based consulting scoped to your question.</p>
          <Link to="/navigator" className="font-semibold text-blue-700 underline">Explore DeeMarine Navigator</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-blue-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-white mb-4">Need Maritime Analytics Support?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Let's discuss how our services can help your organization make better data-driven maritime decisions.
          </p>
          <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 cursor-pointer">
            <Link to="/contact?subject=DeeMarine%20Advisory">Discuss your project</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
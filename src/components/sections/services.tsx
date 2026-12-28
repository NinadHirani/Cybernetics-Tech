import Link from "next/link";
import { ArrowUpRight, Code2, Smartphone, Workflow, Palette, Search } from "lucide-react";
import { services } from "@/lib/service-catalog";

const icons = [Code2, Smartphone, Workflow, Palette, Search];
export default function ServicesSection() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <header className="max-w-2xl mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display">Technical services, clearly scoped.</h2>
          <p className="mt-4 text-lg text-slate-400">Start with a problem. Agree on the deliverables, testing and handover before any work begins.</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Link href={`/services/${service.slug}`} key={service.slug}
                className="group flex flex-col min-h-64 rounded-2xl border border-slate-700 bg-slate-900 p-6 hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-blue-400 transition-colors">
                <div className="flex justify-between items-center mb-7">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400"><Icon size={28} aria-hidden="true" /></div>
                  <ArrowUpRight className="text-slate-400 group-hover:text-blue-400" size={20} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-slate-400 leading-relaxed">{service.summary}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-blue-400">View scope and deliverables</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Link href="/contact-us" className="rounded-lg px-6 py-3 bg-primary text-white font-semibold">Request a project quote</Link>
          <Link href="/our-work" className="text-blue-400 font-semibold hover:underline">Explore example project scopes</Link>
        </div>
      </div>
    </section>
  );
}

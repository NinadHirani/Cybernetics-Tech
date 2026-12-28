import Link from "next/link";
import { CalendarDays, ListTodo, ChartNoAxesCombined } from "lucide-react";
import { engagementExamples } from "@/lib/service-catalog";

const icons = [CalendarDays, ListTodo, ChartNoAxesCombined];
export default function PortfolioSection() {
  return (
    <section id="our-work" className="py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h1 className="text-4xl md:text-5xl font-bold text-white font-display">Example project scopes</h1>
        <p className="mt-4 max-w-2xl text-slate-400 text-lg">These are illustrative engagement ideas, not completed client projects or endorsements. Verified case studies will be published only with permission.</p>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {engagementExamples.map((example, index) => {
            const Icon = icons[index];
            return <article key={example.title} className="overflow-hidden rounded-2xl bg-slate-900 border border-slate-700">
              <div className="bg-slate-800/70 flex items-center justify-center min-h-40" aria-hidden="true"><Icon size={64} strokeWidth={1.3} className="text-blue-400" /></div>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-white">{example.title}</h2>
                <p className="text-slate-400 mt-3">{example.description}</p>
                <Link className="inline-block mt-5 text-blue-400 font-semibold hover:underline" href={`/services/${example.service}`}>View service scope</Link>
              </div>
            </article>;
          })}
        </div>
        <Link href="/contact-us" className="inline-block mt-10 bg-primary px-6 py-3 rounded-lg text-white font-semibold">Discuss your project</Link>
      </div>
    </section>
  );
}

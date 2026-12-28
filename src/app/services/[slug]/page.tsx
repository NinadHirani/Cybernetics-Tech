import type { Metadata } from "next";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { services, getService } from "@/lib/service-catalog";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary, alternates: { canonical: `/services/${slug}` },
    openGraph: { title: service.title, description: service.summary, url: `/services/${slug}` } };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return (
    <main className="min-h-screen bg-background pt-[70px]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
        <Link href="/services" className="inline-flex gap-2 items-center text-slate-400 hover:text-white mb-10"><ArrowLeft size={18} aria-hidden="true" /> All services</Link>
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <div>
            <h1 className="text-4xl md:text-6xl text-white font-bold font-display tracking-tight">{service.title}</h1>
            <p className="text-xl text-slate-400 mt-6 leading-relaxed">{service.summary}</p>
            <h2 className="mt-12 text-2xl font-semibold text-white">What we can scope</h2>
            <ul className="mt-4 grid gap-3">
              {service.scope.map(item => <li key={item} className="flex items-center gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} aria-hidden="true" />{item}</li>)}
            </ul>
            <h2 className="mt-12 text-2xl font-semibold text-white">How we test handover</h2>
            <ul className="mt-4 grid gap-3">
              {service.acceptance.map(item => <li key={item} className="flex items-center gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <aside className="bg-slate-900 border border-slate-700 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-semibold text-white">Proposed deliverables</h2>
            <ul className="mt-5 grid gap-4 text-slate-300">{service.deliverables.map(item => <li key={item} className="border-b border-slate-800 pb-4">{item}</li>)}</ul>
            <p className="mt-5 text-slate-400 text-sm">Scope, estimated cost, schedule, third-party costs and support are agreed in writing. This page is not an order or a guarantee.</p>
            <Link href="/contact-us" className="mt-6 block rounded-lg bg-primary px-5 py-3 text-center text-white font-semibold">Request a quote</Link>
          </aside>
        </div>
      </div>
      <Footer />
    </main>
  );
}

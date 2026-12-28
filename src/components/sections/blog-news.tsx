import Link from "next/link";
export default function BlogNews() {
  return <section className="mx-auto max-w-6xl px-5 py-14">
    <h2 className="text-3xl font-bold text-white">Project updates</h2>
    <p className="mt-3 text-slate-400">Verified announcements and case studies will appear here when available.</p>
    <Link className="mt-5 inline-block text-blue-400 hover:underline" href="/contact-us">Ask about a project</Link>
  </section>;
}

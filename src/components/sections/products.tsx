import Link from "next/link";
export default function ProductsSection() {
  return <section id="our-products" className="mx-auto max-w-6xl px-5 py-16">
    <h2 className="text-3xl font-bold text-white">Products</h2>
    <p className="text-slate-400 mt-4">There are no products offered for direct purchase on this site. Contact us to discuss a scoped service engagement.</p>
    <Link href="/services" className="text-blue-400 hover:underline inline-block mt-5">Explore services</Link>
  </section>;
}

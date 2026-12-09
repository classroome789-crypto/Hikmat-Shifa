import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaLeaf, FaClipboardList, FaHandshake } from "react-icons/fa";
import { storeConfig } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "About us",
  description: "Learn about HIKMAT-SHIFA and our approach to herbal and natural care.",
};

const approach = [
  {
    icon: FaLeaf,
    title: "Herbal & natural care",
    description: "A focused selection of products, presented with clear and useful information.",
  },
  {
    icon: FaClipboardList,
    title: "Clear ordering",
    description: "Straightforward product details, checkout options, and order updates.",
  },
  {
    icon: FaHandshake,
    title: "Helpful support",
    description: "Contact us with questions before or after placing an order.",
  },
];

export default function AboutPage() {
  return (
    <main className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-emerald-900/10 bg-gradient-to-br from-white via-white to-emerald-50 p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-800">
              <FaLeaf aria-hidden="true" /> Our story
            </p>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Care rooted in nature,
              <span className="block text-emerald-800"> with {storeConfig.name}.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              {storeConfig.name} is a Pakistan-based herbal and natural care store. We aim to make it easy to learn about our products, place an order, and reach us when you need help.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Browse products
              </Link>
              <a
                href={`https://wa.me/${storeConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-emerald-900/20 bg-white/80 px-5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-white"
              >
                Contact us on WhatsApp
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm rounded-3xl border border-white bg-white/80 p-4 shadow-lg shadow-emerald-950/5 sm:p-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
              <Image
                src="/hikmat-shifa-mark.png"
                alt={`${storeConfig.name} herbal and natural care logo`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 360px"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900">
              Herbal & natural care
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="our-approach" className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Our approach</p>
          <h2 id="our-approach" className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">
            A straightforward way to shop
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {approach.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

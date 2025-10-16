import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import Image from "next/image";
import Play1 from "./assets/My Haven App - Apps on Google Play.png";
import Play2 from "./assets/My Haven App - Apps on Google Play 2.png";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-gradient">
        <div className="container grid gap-8 py-20 md:grid-cols-2 md:items-center">
          <div className="space-y-6 text-white animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Security App
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Introducing the Haven
            </h1>
            <p className="text-lg text-white/90">
              Your comprehensive safety companion. Receive and send alerts
              effortlessly, no app open needed.
            </p>
            <div className="flex gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-white/90 px-4 py-2 font-medium text-ink hover:bg-white"
              >
                Get in touch
              </Link>
              <Link
                href="#features"
                className="rounded-md border border-white/40 px-4 py-2 font-medium text-white hover:bg-white/10"
              >
                Explore features
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-sm backdrop-blur">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white/40">
              <Image
                src={Play1}
                alt="Haven app preview"
                fill
                className="object-contain animate-float"
                priority
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="container grid gap-8 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Our Features
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Your ultimate safety companion
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-lg">
            <h3 className="text-lg font-semibold">Smart</h3>
            <p className="mt-2 text-slate-600">
              Safety without keeping the app open. Alerts in and out,
              effortlessly.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-lg">
            <h3 className="text-lg font-semibold">Multi Platform</h3>
            <p className="mt-2 text-slate-600">
              Bracelets and watches with built-in data stay connected wherever
              you go.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-lg">
            <h3 className="text-lg font-semibold">One Action</h3>
            <p className="mt-2 text-slate-600">
              Activate Haven to notify the nearest response team with quick
              verification.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="container grid gap-8 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">
              Our company is here to help you
            </h2>
            <p className="mt-3 text-slate-600">
              Haven empowers individuals and organisations with essential tools
              to ensure wellbeing in any situation.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block rounded-md border border-slate-300 px-4 py-2 font-medium hover:bg-white"
            >
              Read more
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={Play2}
                alt="Haven wearable preview"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-12 py-16">
        <div className="grid items-start gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="text-3xl font-bold text-brand">99.9%</span>
            <p className="mt-2 text-sm text-slate-600">
              Uptime across our safety network
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="text-3xl font-bold text-brand">
              <span className="align-super text-base">+</span>50k
            </span>
            <p className="mt-2 text-sm text-slate-600">
              Alerts processed monthly
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="text-3xl font-bold text-brand">24/7</span>
            <p className="mt-2 text-sm text-slate-600">
              Always-on support and response
            </p>
          </div>
        </div>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-2xl font-semibold">How it works</h3>
            <ol className="list-decimal space-y-2 pl-5 text-slate-600">
              <li>Wear your Haven-enabled bracelet or watch</li>
              <li>Trigger an alert with a single action</li>
              <li>Nearest response team is notified and verifies quickly</li>
              <li>Help is dispatched and you stay updated in-app</li>
            </ol>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={Play1}
                alt="How it works preview"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <p className="text-slate-700">
                “Haven makes me feel safe on late commutes. The alerts are
                instant.”
              </p>
              <p className="mt-3 text-sm font-medium text-slate-600">
                — Customer {i}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="rounded-2xl bg-ink p-8 text-white">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold">Download Haven</h3>
              <p className="mt-2 text-slate-300">
                Discover unparalleled safety and peace of mind. Safety at your
                fingertips.
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <a
                href="https://apps.apple.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white px-4 py-2 font-medium text-ink hover:bg-brand-light"
              >
                App Store
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=apps.security.heven.co.za.heven.heaven&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <Newsletter />
      </section>
    </>
  );
}

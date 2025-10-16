import Link from "next/link";
import Image from "next/image";
import Play2 from "../assets/My Haven App - Apps on Google Play 2.png";

export default function SecurityAppPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Security App
          </p>
          <h1 className="mt-2 text-4xl font-semibold">
            Haven — Your Comprehensive Safety Companion
          </h1>
          <p className="mt-3 max-w-3xl text-white/80">
            Instant alerts, reliable connectivity, and 24/7 support—without
            needing to keep the app open.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="mt-0 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
            <h3 className="text-lg font-semibold">Instant Alerts</h3>
            <p className="mt-2 text-slate-600">
              One action triggers rapid verification and notifies the nearest
              response team.
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
            <h3 className="text-lg font-semibold">Always Connected</h3>
            <p className="mt-2 text-slate-600">
              Wearables ship with pre-installed data for uninterrupted
              functionality.
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
            <h3 className="text-lg font-semibold">Trusted Network</h3>
            <p className="mt-2 text-slate-600">
              Built with reliability and 24/7 support to keep you protected.
            </p>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={Play2}
                alt="Haven security app"
                fill
                className="object-contain animate-float"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">How Haven Works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-600">
              <li>Activate the alert from the app or your wearable</li>
              <li>Nearest response team is notified for quick verification</li>
              <li>Help is dispatched and you get real-time updates</li>
            </ol>
            <div className="mt-6 flex gap-3">
              <Link
                href="/download"
                className="rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
              >
                Download
              </Link>
              <a
                href="https://play.google.com/store/apps/details?id=apps.security.heven.co.za.heven.heaven&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-300 px-4 py-2 font-medium hover:bg-white"
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

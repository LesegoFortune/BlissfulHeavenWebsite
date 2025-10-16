import Image from "next/image";
import Play1 from "../assets/My Haven App - Apps on Google Play.png";

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Contact
          </p>
          <h1 className="mt-2 text-4xl font-semibold">We’re here to help</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Get in touch for support, partnerships, or general enquiries.
          </p>
        </div>
      </section>
      <section className="container py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="font-semibold">Email</h3>
            <p className="mt-2 text-slate-600">info@blissfulheaven.co.za</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="font-semibold">Phone</h3>
            <p className="mt-2 text-slate-600">+27 69 1291 913</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="font-semibold">Hours</h3>
            <p className="mt-2 text-slate-600">24/7 support</p>
          </div>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <form className="grid gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <label className="text-sm font-medium">
              Name
              <input
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                placeholder="Your name"
              />
            </label>
            <label className="text-sm font-medium">
              Email
              <input
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                placeholder="you@example.com"
                type="email"
              />
            </label>
            <label className="text-sm font-medium">
              Message
              <textarea
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                placeholder="How can we help?"
                rows={6}
              />
            </label>
            <button className="h-11 rounded-md bg-brand px-4 font-medium text-white hover:bg-brand-dark">
              Send message
            </button>
          </form>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={Play1}
                alt="Contact Haven"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

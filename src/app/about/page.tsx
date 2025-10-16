import Image from "next/image";
import Play2 from "../assets/My Haven App - Apps on Google Play 2.png";

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            About
          </p>
          <h1 className="mt-2 text-4xl font-semibold">
            Our mission is your safety
          </h1>
          <p className="mt-3 max-w-3xl text-white/80">
            We build technology that connects people to rapid, reliable
            help—anywhere, anytime.
          </p>
        </div>
      </section>

      <section className="container grid gap-10 py-16">
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold">Who we are</h2>
            <p className="text-slate-600">
              Haven is an all-in-one safety platform for individuals and
              organisations. Our app and wearables make it effortless to trigger
              alerts and receive assistance—no app open required.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={Play2}
                alt="About Haven"
                fill
                className="object-contain animate-float"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Reliability",
              desc: "99.9% uptime across our network and partners.",
            },
            {
              title: "Speed",
              desc: "Rapid verification minimises false alarms and delays.",
            },
            {
              title: "Privacy",
              desc: "We share only what is needed during safety events.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

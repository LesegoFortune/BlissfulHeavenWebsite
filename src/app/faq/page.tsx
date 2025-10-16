export default function FAQPage() {
  const faqs = [
    {
      q: "Do I need to keep the app open for alerts?",
      a: "No. Haven sends and receives alerts in the background. Wearables work without pairing hassles.",
    },
    {
      q: "Do the wearables require a data plan?",
      a: "They include pre-installed connectivity so they work out of the box.",
    },
    {
      q: "How fast is the response?",
      a: "Alerts notify the nearest response team with quick verification to prevent false alarms.",
    },
    {
      q: "Is my data safe?",
      a: "We prioritise privacy and only share necessary data with trusted partners during safety events.",
    },
  ];

  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            FAQs
          </p>
          <h1 className="mt-2 text-4xl font-semibold">Questions, answered</h1>
          <p className="mt-3 text-white/80">
            Everything you need to know about Haven, devices, and support.
          </p>
        </div>
      </section>
      <section className="container py-16">
        <div className="grid gap-4">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="group rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
            >
              <summary className="cursor-pointer list-none text-lg font-medium">
                {f.q}
              </summary>
              <p className="mt-2 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

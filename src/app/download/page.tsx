import Image from "next/image";
import Play1 from "../assets/My Haven App - Apps on Google Play.png";

export default function DownloadPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Download
          </p>
          <h1 className="mt-2 text-4xl font-semibold">
            Get Haven on your device
          </h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Experience instant alerts, seamless wearables, and peace of mind.
          </p>
        </div>
      </section>
      <section className="container py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Download Haven</h2>
            <p className="mt-4 text-slate-600">
              Discover unparalleled safety and peace of mind. Safety at your
              fingertips, wherever and whenever you need it.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://apps.apple.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src="/badges/app-store.svg"
                  alt="Download on the App Store"
                  className="h-12 w-auto"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=apps.security.heven.co.za.heven.heaven&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src="/badges/google-play.svg"
                  alt="Get it on Google Play"
                  className="h-12 w-auto"
                />
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={Play1}
                alt="Download Haven"
                fill
                className="object-cover animate-float"
                sizes="(min-width: 768px) 560px, 100vw"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

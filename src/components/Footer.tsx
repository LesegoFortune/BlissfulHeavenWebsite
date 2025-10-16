import Link from "next/link";
import Image from "next/image";
import AppIcon from "@/app/assets/My Haven App - Apps on Google Play 3.png";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <Image
              src={AppIcon}
              alt="Blissful Heaven"
              width={32}
              height={32}
              className="h-8 w-8 rounded"
            />
            <span>Blissful Heaven</span>
          </div>
          <p className="text-sm text-slate-600">
            Your comprehensive safety companion.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/contact">Contact us</Link>
            </li>
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/security-app">Security App</Link>
            </li>
            <li>
              <Link href="/faq">FAQs</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold">Contact</h3>
          <p className="text-sm">info@blissfulheaven.co.za</p>
          <p className="text-sm font-medium">+27 69 1291 913</p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#1877F2] hover:opacity-80"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.02 3.657 9.19 8.438 9.94v-7.03H8.078v-2.91h2.36V9.845c0-2.33 1.388-3.62 3.513-3.62.99 0 2.027.177 2.027.177v2.24h-1.142c-1.125 0-1.476.7-1.476 1.417v1.7h2.512l-.401 2.91h-2.111v7.03C18.343 21.25 22 17.08 22 12.06z" />
              </svg>
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X/Twitter"
              className="text-black hover:opacity-80"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.53 3H20l-5.04 5.77L21 21h-6.2l-3.87-5.39L6.45 21H4l5.39-6.17L3 3h6.3l3.5 4.98L17.53 3zm-1.08 16h1.72L8.64 5H6.86l9.59 14z" />
              </svg>
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#E4405F] hover:opacity-80"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm-5 3a5 5 0 110 10 5 5 0 010-10zm0 2.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6zM17.8 6.2a1 1 0 110 2 1 1 0 010-2z" />
              </svg>
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#0A66C2] hover:opacity-80"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8 8h3.8v2.05h.05C12.58 8.86 14 8 16.2 8 20.1 8 23 10.42 23 15.14V23h-4v-6.7c0-1.6-.03-3.66-2.23-3.66-2.24 0-2.58 1.75-2.58 3.55V23h-4V8z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container flex items-center justify-between py-6 text-xs text-slate-500">
          <span>© 2025. All rights reserved.</span>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

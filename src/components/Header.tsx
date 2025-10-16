"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import AppIcon from "@/app/assets/My Haven App - Apps on Google Play 3.png";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-ink"
        >
          <Image
            src={AppIcon}
            alt="Blissful Heaven"
            width={32}
            height={32}
            className="h-8 w-8 rounded"
          />
          <span>Blissful Heaven</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <Link href="/about" className="hover:text-brand">
            About
          </Link>
          <Link href="/security-app" className="hover:text-brand">
            Security App
          </Link>
          <Link href="/download" className="hover:text-brand">
            Download
          </Link>
          <Link href="/blog" className="hover:text-brand">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-brand">
            Contact
          </Link>
        </nav>
        <button
          aria-label="Menu"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="i-heroicons-bars-3 h-6 w-6" />
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white/95 md:hidden">
          <div className="container grid gap-2 py-3">
            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/security-app" onClick={() => setOpen(false)}>
              Security App
            </Link>
            <Link href="/download" onClick={() => setOpen(false)}>
              Download
            </Link>
            <Link href="/blog" onClick={() => setOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

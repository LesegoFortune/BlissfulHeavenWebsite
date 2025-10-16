"use client";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json()).error || "Failed");
        setSubmitted(true);
        setEmail("");
      })
      .catch((err) => setError(err.message || "Something went wrong"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="rounded-2xl bg-brand-gradient p-8 text-white">
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-semibold">Sign up for updates</h3>
          <p className="mt-2 text-white/80">
            Keep me up to date with content, updates, and offers from
            BlissfulHeaven.
          </p>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="h-11 w-full rounded-md border-0 px-4 text-ink placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-white/60 sm:flex-1"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-11 rounded-md bg-black px-5 font-medium text-white hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitted ? "Thanks!" : loading ? "Submitting..." : "Subscribe"}
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-100">{error}</p>}
      </div>
    </div>
  );
}

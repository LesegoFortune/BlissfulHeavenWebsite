type Post = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
};

const posts: Post[] = [
  {
    id: "launch-announcement",
    title: "Haven 2.0 Launch — Faster, Smarter, Safer",
    excerpt:
      "We’re rolling out a major update focused on instant alerts, improved device connectivity, and a cleaner UX.",
    date: "Oct 10, 2025",
    tag: "Product",
  },
  {
    id: "wearables-guide",
    title: "A Quick Guide to Haven Wearables",
    excerpt:
      "Learn how bracelets and watches with built-in data keep you protected anywhere, without pairing hassles.",
    date: "Sep 30, 2025",
    tag: "How-to",
  },
  {
    id: "community-stories",
    title: "Community Stories: Rapid Response That Matters",
    excerpt:
      "Real moments where Haven helped customers feel secure and get timely assistance when it mattered most.",
    date: "Sep 18, 2025",
    tag: "Stories",
  },
  {
    id: "security-tips",
    title: "Everyday Security Tips for Commuters",
    excerpt:
      "Simple, effective habits to stay aware and reduce risk during daily travel and late-night trips.",
    date: "Aug 25, 2025",
    tag: "Tips",
  },
  {
    id: "roadmap",
    title: "What’s Next on the Haven Roadmap",
    excerpt:
      "We’re investing in network reliability, better verification, and new partnerships to expand coverage.",
    date: "Aug 10, 2025",
    tag: "Roadmap",
  },
  {
    id: "faq-updates",
    title: "Updated FAQ: Devices, Subscriptions, and Support",
    excerpt:
      "Your top questions answered: wearables compatibility, data plans, response times, and support channels.",
    date: "Jul 22, 2025",
    tag: "Support",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Blog
          </p>
          <h1 className="mt-2 text-4xl font-semibold">
            Latest from Blissful Heaven
          </h1>
          <p className="mt-3 text-white/80">
            News, releases, guides, and community stories.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "All",
              "Product",
              "How-to",
              "Stories",
              "Tips",
              "Roadmap",
              "Support",
            ].map((tag) => (
              <button
                key={tag}
                className="rounded-full border border-white/40 bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="container py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-36 w-full rounded-lg bg-slate-100 transition group-hover:scale-[1.02]" />
              <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                <span className="rounded-full bg-brand/10 px-2 py-1 font-medium text-brand">
                  {post.tag}
                </span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
                Read more
                <span aria-hidden>→</span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

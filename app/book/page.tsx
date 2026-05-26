import Link from "next/link";

export const metadata = { title: "Book a Session — Lola K. Photography" };

const sessionTypes = [
  {
    title: "Mini Session",
    duration: "30 min",
    price: "From $75",
    desc: "Quick, focused shoot — great for headshots, social content, or a single portrait.",
    color: "bg-blush",
  },
  {
    title: "Portrait Session",
    duration: "1 hour",
    price: "From $150",
    desc: "Full session for individuals or couples. Multiple looks and locations within one shoot.",
    color: "bg-petal",
    featured: true,
  },
  {
    title: "Event Coverage",
    duration: "2–4 hours",
    price: "From $300",
    desc: "Graduations, birthday parties, small celebrations. Full edited gallery delivered.",
    color: "bg-blush",
  },
];

export default function BookPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Let&apos;s shoot</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800">Book a session.</h1>
        <p className="mt-4 text-stone-500 max-w-lg mx-auto leading-relaxed">
          Pick a session type below, then grab a time that works for you. I&apos;ll confirm within 24 hours.
        </p>
      </div>

      {/* Session types */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {sessionTypes.map(({ title, duration, price, desc, color, featured }) => (
          <div
            key={title}
            className={`${color} rounded-3xl p-6 flex flex-col ${featured ? "ring-2 ring-berry relative" : ""}`}
          >
            {featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-berry text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                Most popular
              </span>
            )}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-widest uppercase text-stone-400">{duration}</span>
              <span className="font-semibold text-berry text-sm">{price}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2">{title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed flex-1">{desc}</p>
          </div>
        ))}
      </div>

      {/* Cal.com embed placeholder */}
      <div className="bg-blush rounded-4xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl font-bold text-stone-800">Pick a time</h2>
          <p className="text-sm text-stone-500 mt-2">Booking powered by Cal.com — free, no account required for you.</p>
        </div>

        {/* Placeholder for Cal.com embed */}
        <div className="bg-white rounded-3xl border-2 border-dashed border-rose-200 flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-petal rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-berry" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="font-semibold text-stone-700 text-lg mb-1">Calendar coming soon</p>
          <p className="text-sm text-stone-400 max-w-xs">
            Booking calendar will appear here once connected. For now, reach out via the contact form.
          </p>
          <Link
            href="/contact"
            className="mt-6 bg-berry text-white px-8 py-3 rounded-full font-medium hover:bg-rose-600 transition-colors text-sm"
          >
            Contact me to book
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">Common questions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              q: "How far in advance should I book?",
              a: "I usually book 1–2 weeks out. For events or weekend slots, earlier is better.",
            },
            {
              q: "Where do sessions take place?",
              a: "Wherever makes sense! Parks, neighborhoods, studios — we figure it out together.",
            },
            {
              q: "When do I get my photos?",
              a: "Edited galleries are delivered within 1–2 weeks via an online gallery link.",
            },
            {
              q: "What if the weather is bad?",
              a: "We reschedule, no problem. I always keep a backup date in mind when booking.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-blush rounded-2xl px-6 py-5">
              <p className="font-medium text-stone-800 mb-1.5 text-sm">{q}</p>
              <p className="text-sm text-stone-500 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

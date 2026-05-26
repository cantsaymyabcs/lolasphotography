import Link from "next/link";

export const metadata = { title: "Contact — Lola K. Photography" };

const socials = [
  {
    label: "Instagram",
    handle: "@lolakphoto",
    href: "https://instagram.com",
    color: "from-purple-400 to-pink-400",
    svg: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    handle: "@lolakphoto",
    href: "https://tiktok.com",
    color: "from-stone-800 to-stone-600",
    svg: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    handle: "lolakphoto",
    href: "https://pinterest.com",
    color: "from-red-400 to-red-600",
    svg: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Get in touch</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800">Say hello.</h1>
        <p className="mt-4 text-stone-500 max-w-lg leading-relaxed">
          Have a project in mind? A question? Just want to chat? I&apos;d love to hear from you. I typically respond within 24 hours.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact form */}
        <div className="bg-blush rounded-4xl p-8">
          <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6">Send a message</h2>
          {/* Note: form submission wired to Formspree in production */}
          <form className="space-y-4" action="#" method="POST">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="first" className="block text-xs font-medium text-stone-500 mb-1.5">
                  First name
                </label>
                <input
                  id="first"
                  name="first"
                  type="text"
                  placeholder="Jane"
                  className="w-full bg-white border border-rose-100 rounded-2xl px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-berry/30 focus:border-berry transition-colors"
                />
              </div>
              <div>
                <label htmlFor="last" className="block text-xs font-medium text-stone-500 mb-1.5">
                  Last name
                </label>
                <input
                  id="last"
                  name="last"
                  type="text"
                  placeholder="Smith"
                  className="w-full bg-white border border-rose-100 rounded-2xl px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-berry/30 focus:border-berry transition-colors"
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-stone-500 mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                className="w-full bg-white border border-rose-100 rounded-2xl px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-berry/30 focus:border-berry transition-colors"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs font-medium text-stone-500 mb-1.5">
                What&apos;s this about?
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full bg-white border border-rose-100 rounded-2xl px-4 py-3 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-berry/30 focus:border-berry transition-colors"
              >
                <option value="">Select a topic…</option>
                <option value="booking">Booking inquiry</option>
                <option value="pricing">Pricing question</option>
                <option value="collab">Collaboration</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-medium text-stone-500 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me what you have in mind…"
                className="w-full bg-white border border-rose-100 rounded-2xl px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-berry/30 focus:border-berry transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-berry text-white py-3 rounded-2xl font-medium hover:bg-rose-600 transition-colors"
            >
              Send message
            </button>
          </form>
        </div>

        {/* Social / other contact */}
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-4">Find me online</h2>
            <div className="flex flex-col gap-3">
              {socials.map(({ label, handle, href, color, svg }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-blush hover:bg-petal rounded-2xl px-5 py-4 transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white flex-shrink-0`}>
                    {svg}
                  </div>
                  <div>
                    <p className="font-medium text-stone-700 group-hover:text-berry transition-colors text-sm">{label}</p>
                    <p className="text-xs text-stone-400">{handle}</p>
                  </div>
                  <svg className="w-4 h-4 text-stone-300 ml-auto group-hover:text-berry transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-stone-800 rounded-3xl p-6">
            <h3 className="font-serif text-xl font-semibold text-white mb-2">Ready to book?</h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-4">
              Skip the form and grab a time slot directly. Sessions typically book 1–2 weeks out.
            </p>
            <Link
              href="/book"
              className="inline-block bg-berry text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-rose-600 transition-colors"
            >
              Book a session →
            </Link>
          </div>

          <div className="bg-blush rounded-3xl p-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Response time</p>
            <p className="text-stone-600 text-sm leading-relaxed">
              I check messages daily and typically reply within <strong className="text-stone-800">24 hours</strong>. For urgent inquiries, DM me on Instagram — that&apos;s usually fastest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

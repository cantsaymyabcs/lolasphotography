import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "About — Lola K. Photography" };

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Photo */}
        <div className="relative">
          <div className="relative rounded-4xl overflow-hidden aspect-[3/4]">
            <Image
              src="https://picsum.photos/seed/about-lola/600/800"
              alt="Lola"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blush rounded-3xl -z-10" />
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-petal rounded-2xl -z-10" />
        </div>

        {/* Bio */}
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-4">About me</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 leading-tight">
            Hi, I&apos;m Lola.
          </h1>
          <div className="mt-6 space-y-4 text-stone-600 leading-relaxed">
            <p>
              I picked up my first camera at 15 and haven&apos;t put it down since. Photography gave me a way to be fully present — to actually <em>look</em> at the world instead of just moving through it.
            </p>
            <p>
              I love portraits most. There&apos;s something about the moment a person forgets the camera is there — that&apos;s the shot I&apos;m always chasing. But honestly, I&apos;ll find something worth photographing pretty much anywhere.
            </p>
            <p>
              When I&apos;m not shooting, I&apos;m studying photography, exploring wherever I can, and drinking way too much iced coffee.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { label: "Based in", value: "[Your City]" },
              { label: "Shooting since", value: "2021" },
              { label: "Specialty", value: "Portraits & events" },
              { label: "Camera", value: "Sony A7 IV" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-blush rounded-2xl px-5 py-4">
                <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{label}</p>
                <p className="font-medium text-stone-700">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-4">
            <Link
              href="/book"
              className="bg-berry text-white px-8 py-3 rounded-full font-medium hover:bg-rose-600 transition-colors"
            >
              Book a session
            </Link>
            <Link
              href="/contact"
              className="bg-white text-stone-700 border border-stone-200 px-8 py-3 rounded-full font-medium hover:border-berry hover:text-berry transition-colors"
            >
              Say hello
            </Link>
          </div>
        </div>
      </div>

      {/* What I offer */}
      <div className="mt-24">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Services</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">What I shoot</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Portraits", desc: "Individual, couple, or family sessions. Casual or styled." },
            { title: "Events", desc: "Graduation parties, birthdays, celebrations — I document the whole day." },
            { title: "Nature & Landscape", desc: "Personal project work. Not currently available for client bookings." },
            { title: "Street", desc: "Personal project work. Ongoing exploration of city life." },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-blush rounded-3xl p-6">
              <h3 className="font-serif text-xl font-semibold text-stone-800 mb-2">{title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

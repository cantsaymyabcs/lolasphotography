import Image from "next/image";
import Link from "next/link";
import { galleries, featuredPhotoSeeds } from "@/lib/mockData";
import GalleryCard from "@/components/GalleryCard";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-blush overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-petal text-berry text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
                Based in [Your City]
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-stone-800 leading-tight text-balance">
                Capturing moments
                <span className="text-berry">.</span>
                <br />
                Telling stories
                <span className="text-berry">.</span>
              </h1>
              <p className="mt-6 text-lg text-stone-500 leading-relaxed max-w-md">
                Hi, I&apos;m Lola — a photographer who believes every person, place, and passing second has something worth remembering.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/portfolio"
                  className="bg-berry text-white px-8 py-3 rounded-full font-medium hover:bg-rose-600 transition-colors"
                >
                  See my work
                </Link>
                <Link
                  href="/book"
                  className="bg-white text-stone-700 border border-stone-200 px-8 py-3 rounded-full font-medium hover:border-berry hover:text-berry transition-colors"
                >
                  Book a session
                </Link>
              </div>
            </div>

            {/* Hero image collage */}
            <div className="relative h-[420px] md:h-[520px]">
              <div className="absolute top-0 right-0 w-64 h-80 rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://picsum.photos/seed/hero1/400/500"
                  alt="Featured photo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-0 left-0 w-52 h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="https://picsum.photos/seed/hero2/350/450"
                  alt="Featured photo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-36 h-36 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <Image
                  src="https://picsum.photos/seed/hero3/300/300"
                  alt="Featured photo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-petal rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-rose-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
      </section>

      {/* Featured gallery row */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Selected work</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Recent photos</h2>
          </div>
          <Link href="/portfolio" className="text-sm text-stone-500 hover:text-berry transition-colors font-medium hidden md:block">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featuredPhotoSeeds.map((seed, i) => (
            <div
              key={seed}
              className={`relative rounded-2xl overflow-hidden bg-stone-100 ${
                i === 0 ? "col-span-2 md:col-span-1 row-span-2 aspect-square md:aspect-auto md:h-full" : "aspect-square"
              }`}
            >
              <Image
                src={`https://picsum.photos/seed/${seed}/600/600`}
                alt={`Featured photo ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 md:hidden text-center">
          <Link href="/portfolio" className="text-sm text-stone-500 hover:text-berry transition-colors font-medium">
            View all photos →
          </Link>
        </div>
      </section>

      {/* Gallery categories */}
      <section className="bg-blush">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Browse by category</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Galleries</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleries.map((gallery) => (
              <GalleryCard key={gallery.slug} gallery={gallery} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="bg-stone-800 rounded-4xl px-8 py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="https://picsum.photos/seed/cta-bg/1200/400"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">
              Let&apos;s make something
              <br />
              <span className="text-petal">beautiful together.</span>
            </h2>
            <p className="text-stone-300 mt-4 mb-8 text-lg max-w-md mx-auto">
              Whether it&apos;s portraits, an event, or just a shoot for fun — I&apos;d love to hear from you.
            </p>
            <Link
              href="/book"
              className="inline-block bg-berry text-white px-10 py-4 rounded-full font-medium text-lg hover:bg-rose-600 transition-colors"
            >
              Book a session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

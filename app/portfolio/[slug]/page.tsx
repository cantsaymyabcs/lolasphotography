import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { galleries } from "@/lib/mockData";

export function generateStaticParams() {
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = galleries.find((g) => g.slug === slug);
  return { title: gallery ? `${gallery.title} — Lola K. Photography` : "Gallery" };
}

export default async function GalleryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = galleries.find((g) => g.slug === slug);
  if (!gallery) notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-berry transition-colors mb-10">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        All galleries
      </Link>

      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Gallery</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800">{gallery.title}</h1>
        <p className="mt-4 text-stone-500 max-w-lg leading-relaxed">{gallery.description}</p>
      </div>

      {/* Masonry-style grid using CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {gallery.photos.map((photo) => (
          <div key={photo.id} className="break-inside-avoid rounded-2xl overflow-hidden bg-stone-100 group relative">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {photo.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm">{photo.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Next gallery teaser */}
      <div className="mt-20 pt-12 border-t border-rose-50">
        <p className="text-sm text-stone-400 mb-4">Up next</p>
        <div className="flex flex-wrap gap-4">
          {galleries
            .filter((g) => g.slug !== gallery.slug)
            .slice(0, 2)
            .map((g) => (
              <Link
                key={g.slug}
                href={`/portfolio/${g.slug}`}
                className="bg-blush text-stone-700 hover:text-berry hover:bg-petal px-6 py-3 rounded-full text-sm font-medium transition-colors"
              >
                {g.title} →
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

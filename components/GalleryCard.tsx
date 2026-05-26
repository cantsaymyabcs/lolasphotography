import Image from "next/image";
import Link from "next/link";
import type { Gallery } from "@/lib/mockData";

export default function GalleryCard({ gallery }: { gallery: Gallery }) {
  return (
    <Link href={`/portfolio/${gallery.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-stone-100">
        <Image
          src={`https://picsum.photos/seed/${gallery.coverSeed}/800/600`}
          alt={gallery.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-white text-sm font-medium">View gallery →</p>
        </div>
      </div>
      <div className="mt-4 px-1">
        <h3 className="font-serif text-xl font-semibold text-stone-800 group-hover:text-berry transition-colors">
          {gallery.title}
        </h3>
        <p className="mt-1 text-sm text-stone-500 leading-relaxed line-clamp-2">
          {gallery.description}
        </p>
        <p className="mt-2 text-xs text-stone-400">{gallery.photos.length} photos</p>
      </div>
    </Link>
  );
}

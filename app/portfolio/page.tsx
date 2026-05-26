import { galleries } from "@/lib/mockData";
import GalleryCard from "@/components/GalleryCard";

export const metadata = { title: "Portfolio — Lola K. Photography" };

export default function PortfolioPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest uppercase text-berry mb-2">Work</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800">Portfolio</h1>
        <p className="mt-4 text-stone-500 max-w-lg leading-relaxed">
          A collection of moments, people, and places. Browse by category below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {galleries.map((gallery) => (
          <GalleryCard key={gallery.slug} gallery={gallery} />
        ))}
      </div>
    </div>
  );
}

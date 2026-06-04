import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

const feedImages = [
  "/images/instagram_feed_01.jpg",
  "/images/instagram_feed_02.jpg",
  "/images/instagram_feed_03.jpg",
  "/images/instagram_feed_04.jpg",
  "/images/instagram_feed_05.jpg",
  "/images/instagram_feed_06.jpg",
];

export default function InstagramFeed() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="SÍGUENOS EN INSTAGRAM"
          title="@METALPREST"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {feedImages.map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/metalprest/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
            >
              <div
                className="w-full h-full bg-cover bg-center bg-dark-alt transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/60 transition-all duration-300 flex items-center justify-center">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/metalprest/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-dark font-heading font-semibold uppercase tracking-wider hover:text-primary transition-colors"
          >
            VER PERFIL COMPLETO →
          </a>
        </div>
      </div>
    </section>
  );
}

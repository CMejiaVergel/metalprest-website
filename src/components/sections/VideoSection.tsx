import SectionHeader from "@/components/ui/SectionHeader";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";

export default function VideoSection() {
  return (
    <section className="bg-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="EN ACCIÓN"
          title="CONOCE NUESTRO TRABAJO"
          light
        />
        <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Video corporativo MetalPrest Group" />
      </div>
    </section>
  );
}

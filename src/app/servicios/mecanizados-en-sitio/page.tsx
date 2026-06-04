import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";

export const metadata: Metadata = {
  title: "Mecanizados en Sitio | MetalPrest Group",
  description:
    "Soluciones de mecanizado in-house directamente en tus instalaciones. Reparaciones, ajustes y proyectos especializados sin complicaciones logísticas.",
};

const reasons = [
  {
    title: "Equipos que no pueden ser desmontados",
    desc: "Cuando el tamaño o la complejidad del equipo impide su traslado al taller.",
  },
  {
    title: "Urgencias de mantenimiento",
    desc: "Sin tiempo de traslado, actuamos rápido para minimizar el downtime.",
  },
  {
    title: "Proyectos en locaciones remotas",
    desc: "Offshore, campo y locaciones de difícil acceso con equipos portátiles.",
  },
  {
    title: "Reducción de costos logísticos",
    desc: "Elimina gastos de transporte, embalaje y seguros de maquinaria pesada.",
  },
  {
    title: "Minimización de parada de planta",
    desc: "Intervenciones más rápidas que reducen el tiempo de producción perdido.",
  },
];

const galleryImages = [
  "/images/servicio_mecanizado_sitio_equipo.jpg",
  "/images/mecanizado_sitio_galeria_01.jpg",
  "/images/mecanizado_sitio_galeria_02.jpg",
  "/images/mecanizado_sitio_galeria_03.jpg",
  "/images/mecanizado_sitio_galeria_04.jpg",
  "/images/mecanizado_sitio_galeria_05.jpg",
];

export default function MecanizadosEnSitioPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage:
              "url('/images/servicio_mecanizado_sitio_campo.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <nav className="text-gray-mid text-sm mb-6 font-body">
            <a href="/" className="hover:text-primary transition-colors">
              Inicio
            </a>
            <span className="mx-2">&gt;</span>
            <a
              href="/servicios"
              className="hover:text-primary transition-colors"
            >
              Servicios
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-white">Mecanizados en Sitio</span>
          </nav>
          <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
            IN-HOUSE · SIN COMPLICACIONES LOGÍSTICAS
          </span>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            MECANIZADOS EN SITIO
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <p className="text-lg text-dark/80 leading-relaxed">
              Nuestra oferta de mecanizados EN SITIO (In House) brinda
              soluciones personalizadas y ágiles para tus necesidades
              metalmecánicas. Eliminamos las complicaciones logísticas al
              permitir que nuestros expertos realicen los mecanizados
              directamente en tus instalaciones.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed mt-4">
              Ya sea para reparaciones, ajustes o proyectos especializados,
              contamos con un equipo altamente capacitado y equipamiento de
              última generación para garantizar resultados precisos y oportunos.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              ¿CUÁNDO ELEGIRLO?
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              MECANIZADO EN SITIO
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="bg-white p-8 border-t-3 border-primary"
              >
                <h3 className="font-heading font-bold text-lg text-dark mb-2">
                  {r.title}
                </h3>
                <p className="text-dark/60 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              EN ACCIÓN
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              VIDEO DEMOSTRATIVO
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <YouTubeEmbed
            videoId="dQw4w9WgXcQ"
            title="Mecanizado en sitio MetalPrest"
          />
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              GALERÍA
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              TRABAJOS EN CAMPO
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className="aspect-square bg-cover bg-center bg-dark-alt"
                style={{ backgroundImage: `url(${src})` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-heading font-bold text-4xl text-white">
            ¿NECESITAS MECANIZADO EN SITIO?
          </h2>
          <p className="text-gray-mid mt-4 max-w-2xl mx-auto">
            Contáctanos y llevamos la precisión a tus instalaciones.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button href="/contacto" variant="primary">
              SOLICITAR SERVICIO →
            </Button>
            <Button
              href="https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+me+gustar%C3%ADa+informaci%C3%B3n+sobre+mecanizados+en+sitio."
              variant="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              WHATSAPP
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

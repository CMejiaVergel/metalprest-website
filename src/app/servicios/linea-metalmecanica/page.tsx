import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";

export const metadata: Metadata = {
  title: "Línea Metalmecánica | MetalPrest Group",
  description:
    "Fabricación de componentes de alta precisión con tecnología CNC y convencional. Mecanizado, fresado, rectificado y control de calidad dimensional.",
};

const capabilities = [
  { icon: "cpu", label: "Mecanizado CNC de alta velocidad" },
  { icon: "tool", label: "Torno convencional de precisión" },
  { icon: "layers", label: "Fresado CNC multieje" },
  { icon: "disc", label: "Rectificado cilíndrico y plano" },
  { icon: "zap", label: "Corte y conformado de metales" },
  { icon: "check-circle", label: "Control de calidad dimensional" },
];

const galleryImages = [
  "/images/servicio_metalmecanica_pieza.jpg",
  "/images/servicio_metalmecanica_convencional.jpg",
  "/images/metalmecanica_galeria_01.jpg",
  "/images/metalmecanica_galeria_02.jpg",
  "/images/metalmecanica_galeria_03.jpg",
  "/images/metalmecanica_galeria_04.jpg",
];

export default function LineaMetalmecanicaPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: "url('/images/servicio_metalmecanica_cnc.png')",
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
            <span className="text-white">Línea Metalmecánica</span>
          </nav>
          <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
            FABRICACIÓN DE ALTA PRECISIÓN
          </span>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            LÍNEA METALMECÁNICA
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <p className="text-lg text-dark/80 leading-relaxed">
              Especializados en la fabricación de componentes de alta precisión,
              nos destacamos por la perfección en cada detalle. Nuestro
              compromiso con la calidad se refleja en rigurosos estándares de
              fabricación y reparación de piezas metalmecánicas para la
              industria.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed mt-4">
              Con un enfoque especializado en mecanizados por arranque de viruta
              mediante tecnología CNC y convencional, ofrecemos soluciones de
              vanguardia para todas tus necesidades industriales.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              CAPACIDADES
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              EQUIPOS Y TECNOLOGÍA
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.label}
                className="bg-white p-6 flex items-center gap-4 border-l-3 border-primary"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8D400"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <span className="font-body font-medium text-dark">
                  {cap.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              GALERÍA
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              PRODUCTOS Y PROCESOS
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
            ¿NECESITAS UN PRESUPUESTO?
          </h2>
          <p className="text-gray-mid mt-4 max-w-2xl mx-auto">
            Contáctanos para recibir asesoría especializada en mecanizados CNC y
            convencionales.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button href="/contacto" variant="primary">
              SOLICITAR COTIZACIÓN →
            </Button>
            <Button
              href="https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+me+gustar%C3%ADa+informaci%C3%B3n+sobre+mecanizados+CNC."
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

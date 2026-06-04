import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Intercambiadores de Calor | MetalPrest Group",
  description:
    "Desarrollo de ingeniería, fabricación, mantenimiento e instalación de intercambiadores de calor para la industria en general.",
};

const services = [
  "Desarrollo de ingeniería y diseño",
  "Fabricación de intercambiadores nuevos",
  "Mantenimiento predictivo y correctivo",
  "Instalación y puesta en marcha",
  "Limpieza química y mecánica",
  "Pruebas hidrostáticas y de hermeticidad",
  "Comercialización e importación de repuestos",
  "Representación técnica de marcas",
];

const galleryImages = [
  "/images/servicio_intercambiador_fabricacion.png",
  "/images/servicio_intercambiador_instalacion.jpg",
  "/images/intercambiador_galeria_01.jpg",
  "/images/intercambiador_galeria_02.jpg",
  "/images/intercambiador_galeria_03.jpg",
  "/images/intercambiador_galeria_04.jpg",
];

export default function IntercambiadoresPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage:
              "url('/images/servicio_intercambiador_fabricacion.png')",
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
            <span className="text-white">Intercambiadores de Calor</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            INTERCAMBIADORES DE CALOR
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <p className="text-lg text-dark/80 leading-relaxed">
              Ofrecemos desarrollo de ingeniería, fabricación, mantenimiento,
              instalación y puesta en marcha de intercambiadores de calor para
              la industria en general.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed mt-4">
              Contamos con un equipo de profesionales preparados para ejecutar
              proyectos integrales, así como para la comercialización,
              importación, exportación y representación técnica de materiales,
              herramientas y repuestos relacionados.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              SERVICIOS ESPECÍFICOS
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              SOLUCIONES EN INTERCAMBIADORES
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s}
                className="bg-white p-6 text-center border-b-3 border-primary"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8D400"
                  strokeWidth="2"
                  className="mx-auto mb-4"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <span className="font-body text-sm text-dark/80">{s}</span>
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
              PROYECTOS REALIZADOS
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
            ¿NECESITAS UN INTERCAMBIADOR?
          </h2>
          <p className="text-gray-mid mt-4 max-w-2xl mx-auto">
            Solicita información sobre fabricación, mantenimiento o instalación
            de intercambiadores de calor.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button href="/contacto" variant="primary">
              SOLICITAR COTIZACIÓN →
            </Button>
            <Button
              href="https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+me+gustar%C3%ADa+informaci%C3%B3n+sobre+intercambiadores+de+calor."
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

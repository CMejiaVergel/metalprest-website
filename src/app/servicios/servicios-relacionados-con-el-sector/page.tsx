import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Servicios Relacionados | MetalPrest Group",
  description:
    "Mantenimiento de bombas, válvulas, balanceo dinámico, alineación láser, termografía, taponamiento de fugas y más servicios especializados.",
};

const services = [
  {
    icon: "activity",
    title: "Mantenimiento de Bombas Industriales y Pruebas Hidrostáticas",
    desc: "Diagnóstico, reparación y puesta en marcha de bombas industriales con pruebas de presión certificadas.",
  },
  {
    icon: "toggle-right",
    title: "Mantenimiento y Pruebas Hidrostáticas de Válvulas",
    desc: "Mantenimiento integral de válvulas industriales y verificación de hermeticidad bajo presión.",
  },
  {
    icon: "rotate-cw",
    title: "Balanceo Dinámico de Elementos Rotativos",
    desc: "Corrección de desbalances en rotores, turbinas, ventiladores e impulsores para extender vida útil.",
  },
  {
    icon: "pen-tool",
    title: "Diseño de Componentes Mecánicos",
    desc: "Ingeniería aplicada al diseño de piezas y sistemas mecánicos a la medida de cada proyecto.",
  },
  {
    icon: "crosshair",
    title: "Alineación Láser",
    desc: "Alineación de alta precisión de acoplamientos bomba-motor mediante tecnología láser.",
  },
  {
    icon: "droplet",
    title: "Taponamiento de Fugas y Recuperación de Espesores",
    desc: "Soluciones en caliente y en frío para fugas en tuberías y equipos en operación.",
  },
  {
    icon: "bar-chart-2",
    title: "Análisis de Vibraciones",
    desc: "Diagnóstico predictivo de maquinaria rotativa mediante análisis espectral de vibraciones.",
  },
  {
    icon: "sun",
    title: "Termografía Industrial",
    desc: "Inspección no destructiva con cámara termográfica para detección de fallas eléctricas y mecánicas.",
  },
];

const galleryImages = [
  "/images/servicio_balanceo_dinamico.jpg",
  "/images/servicio_alineacion_laser.jpg",
  "/images/servicio_tapones_fugas.jpg",
  "/images/servicio_termografia.jpg",
  "/images/servicio_relacionado_galeria_01.jpg",
  "/images/servicio_relacionado_galeria_02.jpg",
];

export default function ServiciosRelacionadosPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: "url('/images/servicio_bombas_valvulas.png')",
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
            <span className="text-white">Servicios Relacionados</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            SERVICIOS RELACIONADOS
            <br />
            CON EL SECTOR
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-lg text-dark/80 leading-relaxed max-w-4xl">
            Ofrecemos una amplia gama de servicios especializados complementarios
            a nuestra línea principal, diseñados para cubrir todas las
            necesidades de mantenimiento, diagnóstico y optimización de tus
            equipos industriales.
          </p>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              SERVICIOS
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              SOLUCIONES ESPECIALIZADAS
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white p-8 border-l-3 border-primary flex gap-5"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8D400"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark">
                    {s.title}
                  </h3>
                  <p className="text-dark/60 text-sm mt-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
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
              TRABAJOS REALIZADOS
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

      <section className="py-24 bg-dark" id="fugas">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              ESPECIALIDAD
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mt-4">
              TAPONAMIENTO DE FUGAS
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-mid text-lg leading-relaxed">
              Soluciones en caliente y en frío para fugas en tuberías y equipos
              en operación. Nuestras técnicas especializadas permiten mantener la
              continuidad operativa sin necesidad de detener la producción,
              garantizando seguridad y efectividad en cada intervención.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contacto" variant="primary">
                SOLICITAR SERVICIO →
              </Button>
              <Button
                href="https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+necesito+informaci%C3%B3n+sobre+taponamiento+de+fugas."
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                WHATSAPP
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

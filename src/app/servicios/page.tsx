import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Servicios | MetalPrest Group",
  description:
    "Soluciones integrales de ingeniería metalmecánica: línea metalmecánica, mecanizados en sitio, intercambiadores de calor y servicios relacionados.",
};

const services = [
  {
    title: "LÍNEA METALMECÁNICA",
    image: "/images/servicio_metalmecanica_cnc.png",
    desc: "Especializados en la fabricación de componentes de alta precisión con tecnología CNC y convencional. Destacamos por la perfección en cada detalle bajo rigurosos estándares de calidad.",
    capabilities: [
      "Mecanizado CNC de alta velocidad",
      "Torno convencional de precisión",
      "Fresado CNC multieje",
      "Rectificado cilíndrico y plano",
      "Corte y conformado de metales",
    ],
    href: "/servicios/linea-metalmecanica",
  },
  {
    title: "MECANIZADOS EN SITIO",
    image: "/images/servicio_mecanizado_sitio_campo.png",
    desc: "Soluciones personalizadas y ágiles directamente en tus instalaciones. Eliminamos complicaciones logísticas llevando la precisión donde la necesitas.",
    capabilities: [
      "Reparaciones sin desmontaje",
      "Urgencias de mantenimiento",
      "Proyectos en locaciones remotas",
      "Reducción de costos logísticos",
      "Mínima parada de planta",
    ],
    href: "/servicios/mecanizados-en-sitio",
  },
  {
    title: "INTERCAMBIADORES DE CALOR",
    image: "/images/servicio_intercambiador_fabricacion.png",
    desc: "Ingeniería, fabricación, mantenimiento, instalación y puesta en marcha de intercambiadores de calor para la industria en general.",
    capabilities: [
      "Desarrollo de ingeniería y diseño",
      "Fabricación de intercambiadores nuevos",
      "Mantenimiento predictivo y correctivo",
      "Instalación y puesta en marcha",
      "Pruebas hidrostáticas",
    ],
    href: "/servicios/linea-intercambiadores-de-calor",
  },
  {
    title: "SERVICIOS RELACIONADOS",
    image: "/images/servicio_bombas_valvulas.png",
    desc: "Soluciones especializadas complementarias: balanceo dinámico, alineación láser, termografía, pruebas hidrostáticas, taponamiento de fugas y más.",
    capabilities: [
      "Balanceo dinámico de elementos rotativos",
      "Alineación láser de precisión",
      "Termografía industrial",
      "Taponamiento de fugas",
      "Análisis de vibraciones",
    ],
    href: "/servicios/servicios-relacionados-con-el-sector",
  },
  {
    title: "TAPONAMIENTO DE FUGAS",
    image: "/images/servicio_tapones_fugas.png",
    desc: "Soluciones en caliente y en frío para fugas en tuberías y equipos en operación. Técnicas especializadas para mantener la continuidad operativa.",
    capabilities: [
      "Taponamiento en caliente",
      "Taponamiento en frío",
      "Recuperación de espesores",
      "Fugas a presión",
      "Reparación sin parada",
    ],
    href: "/servicios/servicios-relacionados-con-el-sector#fugas",
  },
];

export default function ServiciosPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/95 to-dark-alt" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <nav className="text-gray-mid text-sm mb-6 font-body">
            <a href="/" className="hover:text-primary transition-colors">
              Inicio
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-white">Servicios</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white">
            PORTAFOLIO DE SERVICIOS
          </h1>
          <p className="text-gray-mid text-xl mt-4 max-w-3xl">
            Soluciones integrales de ingeniería metalmecánica para la industria
          </p>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {services.map((s, i) => (
            <div
              key={s.href}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
            >
              {i % 2 === 0 ? (
                <>
                  <div
                    className="aspect-[4/3] bg-cover bg-center"
                    style={{ backgroundImage: `url(${s.image})` }}
                  />
                  <div>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark">
                      {s.title}
                    </h2>
                    <div className="w-[60px] h-[3px] bg-primary my-4" />
                    <p className="text-dark/70 leading-relaxed">{s.desc}</p>
                    <ul className="mt-6 space-y-2">
                      {s.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-3 text-sm text-dark/70"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#C8D400"
                            strokeWidth="2"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {cap}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button href={s.href} variant="outline-dark">
                        VER DETALLE →
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="lg:order-2">
                    <div
                      className="aspect-[4/3] bg-cover bg-center"
                      style={{ backgroundImage: `url(${s.image})` }}
                    />
                  </div>
                  <div className="lg:order-1">
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark">
                      {s.title}
                    </h2>
                    <div className="w-[60px] h-[3px] bg-primary my-4" />
                    <p className="text-dark/70 leading-relaxed">{s.desc}</p>
                    <ul className="mt-6 space-y-2">
                      {s.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-3 text-sm text-dark/70"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#C8D400"
                            strokeWidth="2"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {cap}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button href={s.href} variant="outline-dark">
                        VER DETALLE →
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
